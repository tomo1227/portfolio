FROM mcr.microsoft.com/devcontainers/base:bookworm
RUN apt update && \
    apt install -y vim curl xdg-utils
ARG USERNAME=vscode
RUN . /home/${USERNAME}/.bashrc

ENV PATH="/home/${USERNAME}/.local/bin:${PATH}"

RUN curl -fsSL https://aka.ms/apm-unix -o /tmp/apm-install.sh \
    && sh /tmp/apm-install.sh --prefix /usr/local \
    && chmod a+rx /usr/local/lib/apm \
    && rm /tmp/apm-install.sh \
    && runuser -u "${USERNAME}" -- apm --version
