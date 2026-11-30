-- Run once in Supabase Dashboard > SQL Editor > New query.
-- Public visitors can read and add short notes. They cannot edit or delete notes.

create table if not exists public.guestbook_notes (
  id uuid primary key default gen_random_uuid(),
  callsign text,
  note text not null,
  created_at timestamptz not null default now(),
  constraint guestbook_note_length
    check (char_length(btrim(note)) between 1 and 180),
  constraint guestbook_callsign_length
    check (callsign is null or char_length(btrim(callsign)) between 1 and 24)
);

alter table public.guestbook_notes enable row level security;

grant usage on schema public to anon;
grant select on public.guestbook_notes to anon;
grant insert (callsign, note) on public.guestbook_notes to anon;

drop policy if exists "Visitors can read shared notes" on public.guestbook_notes;
drop policy if exists "Visitors can add short transmissions" on public.guestbook_notes;

create policy "Visitors can read shared notes"
  on public.guestbook_notes for select to anon
  using (true);

create policy "Visitors can add short transmissions"
  on public.guestbook_notes for insert to anon
  with check (
    (callsign is null or char_length(btrim(callsign)) between 1 and 24)
    and char_length(btrim(note)) between 1 and 180
  );
