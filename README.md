# TodoNest

TodoNest is a NestJS project for learning NestJS and applying object-oriented programming concepts.

## Requirements

- [Bun](https://bun.sh/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine with Compose)

## Start the project locally

From the project directory:

1. Install the dependencies:

   ```bash
   bun install
   ```

2. Start the PostgreSQL database:

   ```bash
   docker compose up -d postgres
   ```

   Compose creates the `todonest-postgres` container and the `todonest` database if they do not exist. This command also recreates the container if it was removed. The database settings have development defaults; see `.env.example` to customize them.

   Check that PostgreSQL is ready:

   ```bash
   docker compose ps
   docker compose logs postgres
   ```

3. Start the NestJS application:

   ```bash
   bun run start:dev
   ```

   The API is available at `http://localhost:3000`. In development, TypeORM creates or updates the database tables automatically.

## Database lifecycle

The database stores its data in a named Docker volume, so stopping or removing the container does not normally delete the data.

Stop and remove the container while keeping the database data:

```bash
docker compose down
```

Start it again (or recreate it if it was deleted):

```bash
docker compose up -d postgres
```

If the container is running but the application still reports `ECONNREFUSED`, recreate it with the current port mapping:

```bash
docker compose up -d --force-recreate postgres
```

This recreates the container but keeps the named database volume.

To delete the database data as well, run `docker compose down -v`. This is destructive.

## Other commands

```bash
# Start once
bun run start

# Build
bun run build

# Unit tests
bun run test

# End-to-end tests
bun run test:e2e
```
