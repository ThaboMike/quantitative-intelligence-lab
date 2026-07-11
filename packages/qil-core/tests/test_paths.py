from qil_core.paths import repo_root, web_data_dir


def test_repo_root_exists():
    root = repo_root()
    assert root.exists()
    assert (root / "packages").is_dir()


def test_web_data_dir():
    data = web_data_dir()
    assert "data" in str(data)
