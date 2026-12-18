# Database

PostgreSQL is shared by `apps/web` and `apps/api`. This directory is the only place the schema is defined. Neither app creates or alters tables.

Migrations are plain SQL files run with [dbmate](https://github.com/amacneil/dbmate) (`brew install dbmate`).

```sh
export DATABASE_URL=postgres://postgres:postgres@localhost:5432/posttandem
dbmate --migrations-dir db/migrations new create_creators
dbmate --migrations-dir db/migrations up
dbmate --migrations-dir db/migrations rollback
```

Each file has a `-- migrate:up` and a `-- migrate:down` section. Never edit a migration that has been applied outside your machine; add a new one.
