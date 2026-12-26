import json

import pytest

from app.database.seed_demo import ALLOWED_FIXTURE_SOURCES, load_fixtures


def write_fixture_file(tmp_path, fixtures):
    path = tmp_path / "fixtures.json"
    path.write_text(json.dumps(fixtures), encoding="utf-8")
    return path


def test_load_fixtures_accepts_each_frontend_seed_module(tmp_path) -> None:
    fixtures = [{"source": source, "data": {}} for source in sorted(ALLOWED_FIXTURE_SOURCES)]

    assert load_fixtures(write_fixture_file(tmp_path, fixtures)) == fixtures


def test_load_fixtures_rejects_missing_or_unknown_modules(tmp_path) -> None:
    fixtures = [{"source": source, "data": {}} for source in sorted(ALLOWED_FIXTURE_SOURCES)][:-1]

    with pytest.raises(ValueError, match="incomplete"):
        load_fixtures(write_fixture_file(tmp_path, fixtures))

    fixtures.append({"source": "unexpected", "data": {}})
    with pytest.raises(ValueError, match="unsupported or duplicated"):
        load_fixtures(write_fixture_file(tmp_path, fixtures))
