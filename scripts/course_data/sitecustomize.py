"""Let course code read its teaching data from this checkout during a build.

Lessons load data from a public GitHub address, because readers run them in Colab.
prepare.py puts this folder on PYTHONPATH, so every Python process of a course build
answers that address from the course's own files. A build then tests the data of its
own commit and needs no other repository. The published lessons stay as written.
"""

import os
import urllib.request
from pathlib import Path
from urllib.parse import unquote

ADDRESS = os.environ.get("ECON101_DATA_ADDRESS")
FOLDER = os.environ.get("ECON101_DATA_FOLDER")

if ADDRESS and FOLDER:
    fetch = urllib.request.urlopen

    def urlopen(url, *args, **kwargs):
        address = getattr(url, "full_url", url)
        if isinstance(address, str) and address.startswith(ADDRESS):
            # A missing file raises, exactly as a missing address would.
            return fetch((Path(FOLDER) / unquote(address[len(ADDRESS):])).as_uri())
        return fetch(url, *args, **kwargs)

    urllib.request.urlopen = urlopen
