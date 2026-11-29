FROM python:3.12-slim@sha256:5e2bdb1b0d542d5039cffb8181c65930093949194a65c365dfb1b0fe13a4fa5b AS install
ADD --checksum=sha256:dc4c187d29a80037594c2dadd1cbc862cb4b8b76166bfd4084314f8ab2bc6221 https://files.pythonhosted.org/packages/c8/b8/914701cb59959f6adee51305d5275dfaec954fe794daa78ecb13c34c2136/kolibri-0.19.5-py2.py3-none-any.whl /tmp/kolibri-0.19.5-py2.py3-none-any.whl
RUN python -m pip install --no-index --no-deps --no-compile --prefix=/opt/kolibri /tmp/*.whl

FROM python:3.12-slim@sha256:5e2bdb1b0d542d5039cffb8181c65930093949194a65c365dfb1b0fe13a4fa5b
RUN apt-get update && apt-get install --no-install-recommends -y iproute2 && rm -rf /var/lib/apt/lists/*     && groupadd -g 1000 kolibri && useradd -u 1000 -g kolibri -M -d /kolibri kolibri
COPY --from=install /opt/kolibri/ /usr/local/
ENV KOLIBRI_HOME=/kolibri HOME=/kolibri
USER kolibri
