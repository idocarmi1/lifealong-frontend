# LifeAlong · Entity relationship diagram

This is the planned data model for the desktop web interface. The current frontend uses fictional examples and simulates saving. This document does not create database tables.

```mermaid
---
config:
  theme: base
  themeVariables: {primaryColor: "#D4F2EE", primaryTextColor: "#102F47",
                   primaryBorderColor: "#297986", lineColor: "#244C68"}
  er: {nodeSpacing: 32, rankSpacing: 48, entityPadding: 6}
---
erDiagram
    direction TB
    %% profiles.id is both PK and FK -> auth.users.id
    %% UK = unique key. No additional UK is defined.
    %% user_id FK -> profiles.id
    %% medication_id FK -> medications.id
    %% schedule_id FK -> medication_schedules.id (optional)
    "auth.users" ||--|| profiles : identifies
    profiles ||--o{ pain_reports : reports
    profiles ||--o{ sleep_logs : tracks
    profiles ||--o{ medication_intakes : logs
    profiles ||--o{ medications : owns
    profiles ||--o{ medication_schedules : plans
    medications ||--o{ medication_schedules : has
    medications ||--o{ medication_intakes : records
    medication_schedules |o--o{ medication_intakes : matches
    "auth.users" {
        uuid id PK
    }
    profiles {
        uuid id PK, FK
        text display_name
        timestamptz created_at
    }
    medications {
        uuid id PK
        uuid user_id FK
        text name
        text purpose
        numeric strength
        text strength_unit
        text dosage_form
        text interval_text
        text instructions
        text source
        timestamptz updated_at
        timestamptz created_at
    }
    medication_schedules {
        uuid id PK
        uuid user_id FK
        uuid medication_id FK
        timestamptz scheduled_at
        numeric planned_quantity
        text planned_unit
        timestamptz created_at
    }
    medication_intakes {
        uuid id PK
        uuid user_id FK
        uuid medication_id FK
        uuid schedule_id FK
        numeric quantity
        text unit
        timestamptz taken_at
        timestamptz created_at
    }
    pain_reports {
        uuid id PK
        uuid user_id FK
        int intensity
        text location
        timestamptz onset_at
        text notes
        timestamptz created_at
    }
    sleep_logs {
        uuid id PK
        uuid user_id FK
        date sleep_date
        int duration_minutes
        text quality
        int awakening_count
        timestamptz created_at
    }
```

## Keys and ownership

Each of the six application tables has an `id` primary key (PK). Supabase manages the external `auth.users` table. Only its primary key is shown. The profile ID is both a primary key and a foreign key (FK). No additional unique key (UK) is defined. Fields without a key marker may repeat.

| Table | Field | Key | References |
| --- | --- | --- | --- |
| `profiles` | `id` | PK, FK | `auth.users.id` |
| `medications` | `user_id` | FK | `profiles.id` |
| `medication_schedules` | `user_id` | FK | `profiles.id` |
| `medication_schedules` | `medication_id` | FK | `medications.id` |
| `medication_intakes` | `user_id` | FK | `profiles.id` |
| `medication_intakes` | `medication_id` | FK | `medications.id` |
| `medication_intakes` | `schedule_id` | FK | `medication_schedules.id` |
| `pain_reports` | `user_id` | FK | `profiles.id` |
| `sleep_logs` | `user_id` | FK | `profiles.id` |

## Reading the diagram

- Every schedule and intake belongs to a medication owned by the same profile.
- An intake may reference zero or one scheduled occurrence. A schedule may have multiple reports. A linked intake and its schedule must refer to the same profile and medication.
- Count a scheduled occurrence once if it has at least one linked report. Divide by the number of occurrences planned for the selected day. Show an empty state if there are none.
- Keep unlinked reports in the history. Do not count them toward scheduled completion. A report records what the patient entered and is not a dosing instruction.
