#! /usr/bin/env bash

# Run migrations
uv run alembic upgrade head

# Create initial data
uv run python -m app.initial_data
