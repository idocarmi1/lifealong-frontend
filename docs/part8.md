# Part 8 • Private audio for pain reports

The walkthrough uses a profile photo as an example. LifeAlong attaches one optional test clip to a saved pain report. The patient still supplies the rating and location. Audio does not change those fields. Documents and transcription are outside this step.

## Step 21 • Private Storage

The [migration](../supabase/migrations/20261230174508_private_pain_recordings.sql) creates the private `pain-recordings` bucket. Its limits are 5 MiB per file and the declared MIME types `audio/webm`, `audio/ogg` and `audio/mp4`. A declaration alone does not verify file contents. Use synthetic clips only.

The object key is `<user UUID>/<pain report UUID>`. This one-to-zero-or-one link uses existing identifiers. The application keeps its six tables and 44 fields. It stores neither a public URL nor an expiring link in the report.

- Insert requires a matching account and report. A row lock protects the link during insert.
- Read and removal require both the stored owner and the account folder to match. No update policy allows overwriting a recording.
- The database refuses to delete a report while its clip exists. Remove the object via the Storage API before deleting that report or closing its account.

The migration is already installed on the practice project. Check the [database setup](../supabase/README.md) before working with a new environment. The script stops if Storage RLS is missing or pre-existing object policies require separate review.

## Step 22 • Upload and retrieval

1. Sign in to the practice site, open the pain page and save a fictional report. Under the history, select **הקלטה** for that report.
2. Choose an audio file or start a recording. Capture needs localhost or HTTPS and a supported browser. The microphone is requested only after an explicit start. Stop manually or wait for the one-minute limit. A supported audio file is the fallback.
3. Listen locally. Discard the clip or press **שמירת הקלטה**. Only that action sends bytes to Storage. The app shows pending operations and preserves the draft on upload failure while the dialog remains open.
4. Sign out, sign back in and open the same report. Choose **טעינה להאזנה** and play the sample. The [client](../src/lib/recordings.js) requests an authenticated download and the [dialog](../src/components/Records/Recording.jsx) releases its temporary playback URL when it closes.
5. Confirm **מחיקת הקלטה**. The report remains and a new recording can be added. Delete only the fictional test report when finished.

## Verification • 30 December 2026

| Check | Observed result |
| --- | --- |
| Hosted service | Two temporary confirmed accounts signed in with normal client permissions. Test audio uploaded and matched the downloaded bytes. Invalid MIME, a second upload at the same path and an unrelated report link were rejected. |
| Isolation | Guest and second account could not download. The second account's delete call affected zero objects. The owner still fetched the original bytes. |
| Removal | Deleting an attached report returned a conflict. Removing the object first allowed report removal. A repeated identical GET initially returned stale bytes after removal. With a fresh cache nonce and no-store, the subsequent download failed and the object was absent from Storage. This does not erase copies already obtained. |
| Chromium | Synthetic microphone, local preview, explicit upload, sign-out, sign-in, playback, cancelled deletion, confirmed deletion and report cleanup passed. A simulated connection failure retained the draft for successful retry. Unsupported, empty and oversized local files produced errors. |
| Layout and access | Two dialog states at ten viewport sizes from 320 to 2560 pixels and two text settings yielded 40 checks without detected horizontal overflow. Escape returned focus to the trigger. The automated scan of the open dialog reported no violations under the selected rules. |
| Project checks | Lint and production build passed. Six application tests and eleven isolated database checks passed, including the Storage metadata fixture. |

These checks cover a development environment. They do not establish compliance, real microphone quality, assistive technology support, cross-browser coverage or complete cache invalidation. Review media validation, quotas, retention and cache behavior before any real-data pilot.
