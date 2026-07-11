"""Project path utilities."""

from pathlib import Path


def repo_root() -> Path:
    """Return monorepo root (works inside Docker at /app)."""
    import os

    if os.environ.get("QIL_REPO_ROOT"):
        return Path(os.environ["QIL_REPO_ROOT"])

    current = Path(__file__).resolve()
    for parent in current.parents:
        if (parent / "pyproject.toml").exists() and (parent / "packages").is_dir():
            return parent
    # Docker precompute fallback
    docker_root = Path("/app")
    if (docker_root / "packages").is_dir():
        return docker_root
    return Path.cwd()


def packages_dir() -> Path:
    return repo_root() / "packages"


def projects_dir() -> Path:
    return repo_root() / "projects"


def web_data_dir() -> Path:
    import os
    override = os.environ.get("QIL_OUTPUT_DIR")
    if override:
        return Path(override)
    return repo_root() / "apps" / "web" / "public" / "data"


def ensure_dir(path: Path) -> Path:
    path.mkdir(parents=True, exist_ok=True)
    return path
