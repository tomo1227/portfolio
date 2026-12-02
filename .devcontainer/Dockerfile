FROM mcr.microsoft.com/devcontainers/base:bookworm
RUN apt update && \
    apt install -y vim curl xdg-utils
ARG USERNAME=vscode
RUN . /home/${USERNAME}/.bashrc
