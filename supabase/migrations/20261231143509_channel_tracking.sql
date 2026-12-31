-- Records which door an enquiry came through and what happened to it afterwards.

alter table public.enquiries
  add column source text not null default 'unknown' check (source ~ '^[a-z0-9_-]{1,40}$'),
  add column status text not null default 'new'
    check (status in ('new','replied','confirmed','booked','closed','no_message')),
  add column first_reply_at timestamptz,
  add column confirmed_at timestamptz,
  add column booked_at timestamptz;

-- Deleting a listing used to delete its enquiries, and the booking history with them.
alter table public.enquiries alter column property_id drop not null;
alter table public.enquiries drop constraint enquiries_property_id_fkey;
alter table public.enquiries add constraint enquiries_property_id_fkey
  foreign key (property_id) references public.properties(id) on delete set null;

-- The database sets the times, so a browser can't send its own.
create function public.stamp_enquiry_status() returns trigger
language plpgsql set search_path to '' as $$
begin
  if new.status is not distinct from old.status then return new; end if;
  if new.status in ('new','no_message') then
    new.first_reply_at := null; new.confirmed_at := null; new.booked_at := null;
  elsif new.status <> 'closed' then
    new.first_reply_at := coalesce(old.first_reply_at, now());
    if new.status = 'replied' then
      new.confirmed_at := null; new.booked_at := null;
    elsif new.status = 'confirmed' then
      new.confirmed_at := coalesce(old.confirmed_at, now()); new.booked_at := null;
    elsif new.status = 'booked' then
      new.confirmed_at := coalesce(old.confirmed_at, now());
      new.booked_at := coalesce(old.booked_at, now());
    end if;
  end if;
  -- 'closed' keeps earlier times: closed with a booked_at is a cancelled booking.
  return new;
end $$;
revoke execute on function public.stamp_enquiry_status() from public, anon, authenticated;

create trigger stamp_enquiry_status before update on public.enquiries
  for each row execute function public.stamp_enquiry_status();

-- Guests can only create a fresh enquiry; they can't mark one as booked.
alter policy "anyone can submit an enquiry" on public.enquiries
  with check (property_id is not null and status = 'new'
    and first_reply_at is null and confirmed_at is null and booked_at is null);

-- Hosts can change the status of their own enquiries, and nothing else.
revoke update on public.enquiries from anon, authenticated;
grant update (status) on public.enquiries to authenticated;
create policy "hosts can update status on own enquiries" on public.enquiries
  for update to authenticated
  using (exists (select 1 from public.properties p
    where p.id = enquiries.property_id and p.host_id = (select auth.uid())))
  with check (exists (select 1 from public.properties p
    where p.id = enquiries.property_id and p.host_id = (select auth.uid())));

-- Weekly funnel by door. This schema isn't exposed to the website.
create schema reporting;
revoke all on schema reporting from public;

create view reporting.weekly_funnel as
with ev as (
  select date_trunc('week', created_at at time zone 'Asia/Kolkata')::date as week,
    coalesce(metadata->>'source','unknown') as source,
    count(distinct metadata->>'visit_id') filter (where event_name = 'page_visit') as visits,
    count(distinct metadata->>'visit_id') filter (where event_name = 'property_card_open') as opened_a_home,
    count(distinct metadata->>'visit_id') filter (where event_name = 'whatsapp_message_host') as tapped_whatsapp
  from public.analytics_events where metadata ? 'visit_id' group by 1, 2
), en as (
  select date_trunc('week', created_at at time zone 'Asia/Kolkata')::date as week, source,
    count(*) filter (where status <> 'no_message') as enquiries,
    count(*) filter (where first_reply_at is not null) as replied,
    count(*) filter (where confirmed_at is not null) as dates_confirmed,
    count(*) filter (where booked_at is not null) as booked,
    count(*) filter (where booked_at is not null and status = 'closed') as cancelled,
    coalesce(sum(check_out - check_in) filter (where status = 'booked'), 0) as nights_booked,
    round((percentile_cont(0.5) within group
      (order by extract(epoch from first_reply_at - created_at) / 60))::numeric) as median_reply_minutes
  from public.enquiries group by 1, 2
)
select week, source,
  coalesce(visits,0) as visits, coalesce(opened_a_home,0) as opened_a_home,
  coalesce(tapped_whatsapp,0) as tapped_whatsapp, coalesce(enquiries,0) as enquiries,
  coalesce(replied,0) as replied, coalesce(dates_confirmed,0) as dates_confirmed,
  coalesce(booked,0) as booked, coalesce(cancelled,0) as cancelled,
  coalesce(nights_booked,0) as nights_booked, median_reply_minutes
from ev full join en using (week, source)
where source <> 'team';
