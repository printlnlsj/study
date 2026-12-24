---
type: Entity
title: Docker
description: 코드와 실행 환경을 Image로 묶어 어디서나 같게 돌리는 Docker의 Layer와 Build Cache, Volume, PID 1과 SIGTERM, 운영에 필요한 설정 전부.
tags: [docker, container, infra, devops]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: docker.lesson.json
sources:
  - id: overview
    resource: https://docs.docker.com/get-started/docker-overview/
    title: "Docker: What is Docker?"
  - id: sec
    resource: https://docs.docker.com/engine/security/
    title: "Docker: Docker Engine security"
  - id: cacheinv
    resource: https://docs.docker.com/build/cache/invalidation/
    title: "Docker: Build cache invalidation"
  - id: cacheopt
    resource: https://docs.docker.com/build/cache/optimize/
    title: "Docker: Optimize cache usage in builds"
  - id: ms
    resource: https://docs.docker.com/build/building/multi-stage/
    title: "Docker: Multi-stage builds"
  - id: vol
    resource: https://docs.docker.com/engine/storage/volumes/
    title: "Docker: Volumes"
  - id: bind
    resource: https://docs.docker.com/engine/storage/bind-mounts/
    title: "Docker: Bind mounts"
  - id: stop
    resource: https://docs.docker.com/reference/cli/docker/container/stop/
    title: "Docker: docker container stop"
  - id: df
    resource: https://docs.docker.com/reference/dockerfile/
    title: "Docker: Dockerfile reference"
  - id: run
    resource: https://docs.docker.com/reference/cli/docker/container/run/
    title: "Docker: docker container run"
  - id: runtime
    resource: https://docs.docker.com/engine/containers/run/
    title: "Docker: Running containers"
  - id: bp
    resource: https://docs.docker.com/build/building/best-practices/
    title: "Docker: Building best practices"
  - id: ctx
    resource: https://docs.docker.com/build/concepts/context/
    title: "Docker: Build context"
  - id: checks
    resource: https://docs.docker.com/reference/build-checks/
    title: "Docker: Build checks"
  - id: secrets
    resource: https://docs.docker.com/build/building/secrets/
    title: "Docker: Build secrets"
  - id: mp
    resource: https://docs.docker.com/build/building/multi-platform/
    title: "Docker: Multi-platform builds"
  - id: bridge
    resource: https://docs.docker.com/engine/network/drivers/bridge/
    title: "Docker: Bridge network driver"
  - id: port
    resource: https://docs.docker.com/engine/network/port-publishing/
    title: "Docker: Port publishing and mapping"
  - id: order
    resource: https://docs.docker.com/compose/how-tos/startup-order/
    title: "Docker Compose: Control startup and shutdown order"
  - id: env
    resource: https://docs.docker.com/compose/how-tos/environment-variables/envvars-precedence/
    title: "Docker Compose: Environment variables precedence"
  - id: profiles
    resource: https://docs.docker.com/compose/how-tos/profiles/
    title: "Docker Compose: Profiles"
  - id: watch
    resource: https://docs.docker.com/compose/how-tos/file-watch/
    title: "Docker Compose: Compose Watch"
  - id: csec
    resource: https://docs.docker.com/compose/how-tos/use-secrets/
    title: "Docker Compose: Secrets"
  - id: res
    resource: https://docs.docker.com/engine/containers/resource_constraints/
    title: "Docker: Resource constraints"
  - id: restart
    resource: https://docs.docker.com/engine/containers/start-containers-automatically/
    title: "Docker: Start containers automatically"
  - id: log
    resource: https://docs.docker.com/engine/logging/configure/
    title: "Docker: Configure logging drivers"
  - id: local
    resource: https://docs.docker.com/engine/logging/drivers/local/
    title: "Docker: Local file logging driver"
  - id: rootless
    resource: https://docs.docker.com/engine/security/rootless/
    title: "Docker: Rootless mode"
  - id: scout
    resource: https://docs.docker.com/scout/
    title: "Docker: Docker Scout"
  - id: pull
    resource: https://docs.docker.com/reference/cli/docker/image/pull/
    title: "Docker: docker image pull"
  - id: hub
    resource: https://docs.docker.com/docker-hub/usage/
    title: "Docker Hub: Usage and limits"
  - id: prune
    resource: https://docs.docker.com/engine/manage-resources/pruning/
    title: "Docker: Prune unused Docker objects"
  - id: csc
    resource: https://docs.docker.com/engine/storage/containerd/
    title: "Docker: containerd image store"
  - id: shim
    resource: https://kubernetes.io/blog/2022/02/17/dockershim-faq/
    title: "Kubernetes: Dockershim Removal FAQ"
  - id: pod
    resource: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/
    title: "Kubernetes: Pod Lifecycle"
  - id: lic
    resource: https://docs.docker.com/subscription-billing/desktop-license/
    title: "Docker: Docker Desktop license"
  - id: rel
    resource: https://docs.docker.com/engine/release-notes/29/
    title: "Docker: Engine 29 release notes"
  - id: desk
    resource: https://docs.docker.com/desktop/release-notes/
    title: "Docker: Docker Desktop release notes"
  - id: compose5
    resource: https://github.com/docker/compose/releases/tag/v5.0.0
    title: "Docker Compose v5.0.0 release"
  - id: compose58
    resource: https://github.com/docker/compose/releases/tag/v5.8.0
    title: "Docker Compose v5.8.0 release"
  - id: dhi
    resource: https://docs.docker.com/dhi/
    title: "Docker: Docker Hardened Images"
---

# 한 줄 정의

코드와 실행 환경을 Image 하나로 묶고, 그 Image를 Namespace와 cgroup으로 격리한 프로세스(Container)로 실행하는 도구다.

# 핵심 용어

- **이미지(Image)**: 앱과 실행 환경을 담은 읽기 전용 파일 묶음. Layer를 쌓아 만든다.
- **컨테이너(Container)**: Image를 실행한 것. Host kernel을 함께 쓰는 격리된 프로세스다.
- **Layer**: `Dockerfile` 명령 하나가 바꾼 파일만 담은 조각. Build Cache의 단위다.
- **볼륨(Volume)**: Container 밖에서 Docker가 관리하는 저장 공간. Container를 지워도 남는다.
- **Multi-stage Build**: `FROM`을 여러 번 써서 build 도구를 최종 Image에서 빼는 방법.
- **PID 1**: Container의 첫 프로세스. `docker stop`의 SIGTERM은 여기로만 간다.
- **Digest**: Image 내용으로 계산한 `sha256` 값. 태그와 달리 바뀌지 않는다.

# 외워둘 숫자

- `docker stop`의 Grace Period: Linux Container는 10초, 지나면 SIGKILL[^stop]
- exit code: 125 Docker 자체 오류, 126 실행할 수 없음, 127 명령을 찾을 수 없음[^runtime], 137은 SIGKILL(128+9)
- `HEALTHCHECK` 기본값: interval 30초, timeout 30초, retries 3회[^df]
- 메모리와 CPU 한도: 기본은 없음[^res]
- `json-file` log driver: 기본은 rotation 없음. `local` driver는 Container마다 100MB까지[^log][^local]
- Docker Hub pull 한도: 로그인 없이 6시간에 100번(IP 기준), 무료 계정은 200번[^hub]

# 전체 정리

## 시작하기: 설치와 docker run

Mac과 Windows는 Docker Desktop을, Linux 서버는 Docker Engine을 설치한다. Docker Desktop은 직원 250명 미만이면서 연 매출 1,000만 달러 미만인 회사, 개인, 교육, 비상업 오픈 소스에서만 무료다. 그보다 큰 회사는 유료 구독이 필요하다.[^lic]

`docker` 명령은 client일 뿐이다. 실제 일은 뒤에서 도는 **Docker daemon**(`dockerd`)이 API로 받아서 한다.[^overview]

```bash
docker run -d --name web -p 127.0.0.1:8080:80 nginx:alpine   # 띄우기
docker logs -f web                                          # 로그 보기
docker exec -it web sh                                      # 안에 들어가기
docker stop web && docker rm web                            # 끄고 지우기
```

| 옵션 | 뜻 |
|---|---|
| `-d` | background로 실행 |
| `--rm` | 끝나면 Container를 지운다. 한 번 쓰고 버릴 때 |
| `-it` | 터미널을 붙인다 |
| `-p 8080:80` | Host 8080 포트를 Container 80 포트로 |
| `-v data:/data` | Volume `data`를 `/data`에 붙인다 |
| `-e KEY=값` | 환경 변수 |

`docker run`은 새 Container를 만든다. 이미 만든 것을 다시 켜는 명령은 `docker start`다. 둘을 헷갈리면 설정이 조금씩 다른 Container가 계속 쌓인다.

## 자주 쓰는 명령

| 하려는 일 | 명령 |
|---|---|
| 꺼진 것까지 목록 보기 | `docker ps -a` |
| 최근 로그 100줄 | `docker logs --tail 100 -t api` |
| 설정과 상태 전부 보기 | `docker inspect api` |
| CPU, 메모리 사용량 | `docker stats` |
| 파일 꺼내기 | `docker cp api:/app/app.log .` |
| Image와 비교해 바뀐 파일 | `docker diff api` |
| Image build | `docker build -t shop-api:1.4.0 .` |
| Layer별 크기와 명령 | `docker history shop-api:1.4.0` |
| Registry에 올리기 | `docker push registry.example.com/shop-api:1.4.0` |
| 디스크 사용량 | `docker system df` |
| Compose로 전부 띄우기 | `docker compose up -d --build` |
| Compose 로그 | `docker compose logs -f api` |

`docker inspect`는 JSON이 길다. 필요한 값만 `-f`로 뽑는다.

```bash
docker inspect -f 'exit={{.State.ExitCode}} oom={{.State.OOMKilled}}' api
```

`docker exec`로 안에 들어가 고친 것은 그 Container에만 남는다. 새로 배포하면 사라진다. 고칠 것은 `Dockerfile`에 적고 다시 build한다.

## Dockerfile 지시어: CMD와 ENTRYPOINT

| 지시어 | 하는 일 | 조심할 점 |
|---|---|---|
| `FROM` | base Image 고르기 | `latest` 대신 버전을 적는다 |
| `WORKDIR` | 작업 폴더. 없으면 만든다 | `RUN cd`는 다음 줄에 이어지지 않는다 |
| `COPY` | 파일 복사 | 보통은 `ADD` 대신 이것을 쓴다 |
| `RUN` | build할 때 명령 실행 | 바꾼 파일이 Layer로 남는다 |
| `ENV` | 실행할 때도 남는 환경 변수 | 비밀값을 넣지 않는다 |
| `ARG` | build할 때만 쓰는 값 | `docker history`에 보인다 |
| `EXPOSE` | 쓰는 포트를 적어 둔 문서 | 포트를 열어 주지 않는다[^df] |
| `USER` | 실행할 사용자 | 없으면 root |
| `HEALTHCHECK` | 상태 확인 명령 | 명령이 Image 안에 있어야 한다 |

**ENTRYPOINT**는 항상 실행할 명령, **CMD**는 바꿀 수 있는 기본값이다. 둘 다 exec form으로 쓰면 이어 붙는다.[^df]

```dockerfile
FROM python:3.12-slim
ENTRYPOINT ["python", "-c", "import sys; print(sys.argv[1:])"]
CMD ["--port", "8000"]
```

```text
$ docker run --rm demo
['--port', '8000']
$ docker run --rm demo --port 9000
['--port', '9000']
$ docker run --rm --entrypoint python demo -V
Python 3.12.16
```

웹 서비스는 `CMD` 하나면 충분하다. `ENTRYPOINT`는 Image를 명령줄 도구처럼 쓸 때 어울린다. exec form은 shell을 거치지 않으므로 `$HOME` 같은 변수를 바꿔 주지 않는다.

## Build: context, .dockerignore, BuildKit

`docker build .`의 `.`이 **build context**다. `COPY`는 이 폴더 안의 파일만 가져올 수 있다. `.dockerignore`는 context에서 뺄 파일을 적는다.[^ctx]

```text
.git
.env
node_modules
__pycache__
*.log
```

아래는 돌려 본 `Dockerfile`이다. Layer 순서와 Multi-stage Build는 단계에서 다뤘다.

```dockerfile
# syntax=docker/dockerfile:1
FROM python:3.12-slim
WORKDIR /app
RUN useradd --uid 10001 --create-home app && mkdir /data && chown app:app /data
COPY requirements.txt .
RUN --mount=type=cache,target=/root/.cache/pip pip install -r requirements.txt
COPY --chown=app:app . .
USER app
EXPOSE 8000
CMD ["python", "main.py"]
```

- **cache mount**(`--mount=type=cache`)는 build 사이에 남는 폴더다. `requirements.txt`가 바뀌어 `pip install`이 다시 돌아도 받아 둔 파일을 다시 쓴다. 최종 Image에는 들어가지 않는다.[^cacheopt]
- `RUN apt-get update`와 `install`은 한 줄로 묶는다. 나누면 오래된 목록이 cache에 남아 옛 버전을 설치한다.[^bp]
- CI는 매번 새 machine이라 cache가 비어 있다. `--cache-to`, `--cache-from`으로 Registry 같은 바깥에 저장한다.[^cacheopt]

실행하지 않고 `Dockerfile`만 검사할 수도 있다.[^checks]

```text
$ docker build --check .
WARNING: JSONArgsRecommended - ...
JSON arguments recommended for CMD to prevent unintended behavior related to OS signals
(줄인 예시)
```

## Volume, bind mount와 권한(UID)

| | Volume | bind mount | tmpfs |
|---|---|---|---|
| 저장하는 곳 | Docker가 관리하는 곳 | 내가 고른 Host 폴더 | 메모리 |
| 쓰는 법 | `-v data:/data` | `-v ./src:/app` | `--tmpfs /tmp` |
| 맞는 곳 | DB, 업로드 파일 | 개발 중 소스, 설정 파일 | 남기면 안 되는 임시 파일 |

bind mount를 붙이면 Image의 그 폴더에 있던 파일은 가려진다. `node_modules`가 없는 폴더를 `/app`에 붙이면 설치해 둔 패키지가 사라진 것처럼 보인다.[^bind]

권한 오류는 대부분 **UID** 때문이다. 파일 주인은 이름이 아니라 숫자로 적히고, Linux에서는 Host와 Container의 숫자가 같은 뜻이다. root로 만든 파일은 UID 1000이 고칠 수 없다.

```text
$ docker run --rm -v orders:/data --user 1000:1000 python:3.12-slim \
    sh -c 'ls -ln /data; echo x >> /data/orders.txt'
-rw-r--r-- 1 0 0 8 Dec 24 08:50 orders.txt
sh: 1: cannot create /data/orders.txt: Permission denied
```

고치는 방법은 `Dockerfile`에서 `mkdir /data && chown app:app /data`를 해 두는 것이다. **빈** Volume을 처음 붙이면 Image의 그 폴더 내용이 복사되고, 실험에서는 주인도 함께 따라왔다.[^vol] 이미 쓰던 Volume이나 bind mount에는 통하지 않으므로 주인을 직접 바꾼다. `chmod 777`은 답이 아니다.

## Network와 포트

`docker network create`나 Compose로 만든 **user-defined bridge**에서는 Container 이름이 곧 DNS 이름이다. 기본 `bridge`에서는 이름으로 찾을 수 없다.[^bridge]

```text
(같은 user-defined bridge의 다른 Container에서)
http://api:8000        → 200
http://localhost:8000  → [Errno 111] Connection refused

(기본 bridge의 Container에서)
api                    → [Errno -2] Name or service not known
```

- Container 안의 `localhost`는 **자기 자신**이다. DB 주소를 `localhost`로 두면 연결이 거절된다. service 이름을 쓴다.
- Container끼리는 `-p`가 필요 없다. `-p`는 Host 바깥에서 들어올 때만 쓴다. 이때 쓰는 포트도 Container 포트다.
- 앱이 `127.0.0.1`에만 listen하면 `-p`를 해도 닿지 않는다. `0.0.0.0`으로 연다.
- Container에서 Host의 서비스를 부를 때 Docker Desktop은 `host.docker.internal`을 쓴다.

가장 위험한 것은 `-p 5432:5432`다. 주소를 안 적으면 **모든 network interface**에 열린다.[^port] Docker가 firewall 규칙을 직접 넣기 때문에 서버에서 막아 둔 줄 알았던 DB가 인터넷에 보일 수 있다. `-p 127.0.0.1:5432:5432`처럼 주소를 적거나 아예 열지 않는다.

## Docker Compose

여러 Container를 `compose.yaml` 하나에 적고 `docker compose up`으로 띄운다. 개발 환경, 통합 테스트, 서버 한 대짜리 운영에 맞는다.

```yaml
services:
  api:
    build: .
    ports: ["127.0.0.1:8080:8000"]
    environment:
      DB_HOST: db
      GREETING: ${GREETING:-hello}
    depends_on:
      db: { condition: service_healthy }
    restart: unless-stopped
    develop:
      watch:
        - { action: sync+restart, path: ., target: /app, ignore: [requirements.txt] }
        - { action: rebuild, path: requirements.txt }
  db:
    image: postgres:16-alpine
    environment: { POSTGRES_PASSWORD_FILE: /run/secrets/db_password }
    secrets: [db_password]
    volumes: ["db-data:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 5
      start_period: 20s
  adminer:
    image: adminer
    profiles: [debug]
volumes: { db-data: {} }
secrets:
  db_password: { file: ./db_password.txt }
```

**`depends_on`만 쓰면 시작 순서만 지킨다.** DB가 연결을 받을 준비가 됐는지는 기다리지 않는다.[^order] 바로 연결하는 client로 견주면 이렇게 갈린다.

```text
depends_on: [db]                     → api-1 | connect failed: [Errno 111] Connection refused
depends_on + service_healthy         → api-1 | db answered b'N'
```

운영 중에도 DB는 재시작될 수 있으니 앱에도 재시도를 넣는다.

- **환경 변수**: `docker compose run -e` > `environment` > `env_file` > Image의 `ENV` 순으로 이긴다. `.env`는 `${GREETING}` 자리를 채우는 데 쓰일 뿐, 저절로 Container에 들어가지 않는다.[^env]
- **profile**: `adminer`는 `docker compose --profile debug up`일 때만 뜬다.[^profiles]
- **Compose Watch**: `docker compose watch`는 파일이 바뀌면 `sync`(복사), `sync+restart`, `rebuild` 중 정한 일을 한다. `build`가 있는 service에만 된다.[^watch]
- **secrets**: 파일로 받아 `/run/secrets/<이름>`에 붙는다. 환경 변수보다 로그에 새기 어렵다.[^csec]

## 자원 제한, restart policy, 로그

기본값은 셋 다 운영에 맞지 않는다.

**메모리 한도가 없다.** Container 하나가 Host 메모리를 다 쓰면 kernel의 OOM killer가 아무 프로세스나 죽일 수 있다.[^res] 한도를 걸면 그 Container만 죽는다.

```text
$ docker run --name api --memory 64m --memory-swap 64m python:3.12-slim \
    python -c "x=bytearray(200*1024*1024)"
$ docker inspect -f 'exit={{.State.ExitCode}} oom={{.State.OOMKilled}}' api
exit=137 oom=true
```

`--memory`와 `--memory-swap`을 같게 하면 swap을 쓰지 못한다. CPU는 `--cpus 1.5`처럼 준다. CPU는 넘쳐도 죽지 않고 느려진다(throttling).

**죽으면 그대로 있다.** `--restart` 기본값은 `no`다.[^restart]

| restart policy | 앱이 죽었을 때 | 사람이 stop한 뒤 daemon이 재시작하면 |
|---|---|---|
| `no` | 그대로 | 그대로 |
| `on-failure:5` | exit code가 0이 아닐 때 5번까지 | 그대로 |
| `always` | 다시 켠다 | 다시 켠다 |
| `unless-stopped` | 다시 켠다 | 그대로 |

`HEALTHCHECK`가 `unhealthy`여도 `docker run`의 restart policy는 움직이지 않는다. 프로세스가 끝나야 움직인다.

**로그가 끝없이 쌓인다.** 앱은 파일이 아니라 stdout, stderr로 쓴다. Docker가 받아서 저장하는데 Engine의 기본인 `json-file`은 rotation을 하지 않는다. `/etc/docker/daemon.json`에서 바꾸고, 이미 만든 Container는 다시 만들어야 적용된다.[^log]

```json
{ "log-driver": "local", "log-opts": { "max-size": "10m", "max-file": "3" } }
```

## 보안

1. **root로 돌리지 않는다.** `USER`가 없으면 Container 안의 root는 Host의 UID 0과 같은 번호다. `USER app`을 적고, 더 엄격하게는 daemon까지 일반 사용자로 돌리는 rootless mode를 쓴다.[^rootless]
2. **비밀값을 `ARG`, `ENV`, `COPY`로 넣지 않는다.** Image를 받은 사람은 누구나 볼 수 있다. build할 때 필요한 token은 secret mount로 넘긴다.[^secrets]
3. **`/var/run/docker.sock`을 함부로 mount하지 않는다.** daemon을 조종할 수 있으면 Host의 root와 같다. `docker` group에 넣는 것도 마찬가지다.[^sec]
4. **권한을 뺀다.** `--read-only`, `--cap-drop ALL`, `--security-opt no-new-privileges`로 시작해 필요한 것만 되돌린다. `--privileged`는 격리를 거의 없앤다.
5. **취약점을 검사한다.** Docker Scout이나 Trivy로 Image의 패키지 목록(**SBOM**)을 취약점 DB와 맞춰 본다.[^scout] base Image를 정기적으로 새로 받아 다시 build하는 것이 실제 해결이다.

`ARG`로 넘긴 token은 이렇게 남는다.

```text
$ docker build --build-arg TOKEN=abc12345 -t leak .
$ docker history --no-trunc --format '{{.CreatedBy}}' leak
RUN |1 TOKEN=abc12345 /bin/sh -c echo "using $TOKEN" > /dev/null # buildkit
ARG TOKEN=abc12345
```

```dockerfile
RUN --mount=type=secret,id=token sh -c 'wc -c < /run/secrets/token'
```

```bash
docker build --secret id=token,src=token.txt .
```

secret mount는 그 `RUN`이 도는 동안에만 파일로 보이고 Layer에 남지 않는다. 패키지 취약점은 [의존성 보안](../concepts/dependency-security.md)에서 이어진다.

## Registry, tag, digest, multi-platform

Image 이름은 `registry/저장소:tag`다. registry를 안 적으면 Docker Hub, tag를 안 적으면 `latest`다. `latest`는 "가장 새것"이라는 보장이 없는 **보통 이름**이다.

| 가리키는 법 | 예 | 바뀌나 | 맞는 곳 |
|---|---|---|---|
| `latest` | `shop-api:latest` | 언제든 | 내 컴퓨터에서 잠깐 |
| 버전 tag | `python:3.12-slim` | patch가 나오면 바뀐다 | base Image |
| commit tag | `shop-api:3f2a91c` | 덮어쓰지 않기로 약속 | 우리 서비스 배포 |
| **Digest** | `python@sha256:5e2b…` | 절대 안 바뀐다 | 똑같은 것을 보장해야 할 때[^pull] |

Digest로 고정하면 보안 patch도 저절로 들어오지 않는다. Dependabot 같은 도구로 갱신 PR을 받는다.

Docker Hub는 로그인하지 않으면 IP마다 6시간에 100번까지만 pull할 수 있다.[^hub] 여러 사람이 IP 하나를 나눠 쓰는 회사나 CI에서 `toomanyrequests`가 나는 이유다. 로그인하거나 사내 mirror를 둔다.

**Multi-platform build**는 tag 하나에 CPU 종류별 Image를 담는다. Apple Silicon에서 만든 `arm64` Image는 `amd64` 서버에서 `exec format error`로 죽는다.

```bash
docker buildx build --platform linux/amd64,linux/arm64 -t registry.example.com/shop-api:1.4.0 --push .
```

다른 CPU를 QEMU로 흉내 내면 compile처럼 무거운 일이 많이 느리다. 언어가 지원하면 cross-compilation을, 아니면 CPU별 builder를 쓴다.[^mp]

## 디버깅 순서

1. `docker ps -a`: 떠 있나, 죽었나. `STATUS`에 exit code가 있다.
2. `docker logs --tail 100 api`: 대부분 여기서 끝난다.
3. `docker inspect -f '{{.State.OOMKilled}}' api`: 메모리 때문인지 본다.
4. `docker exec -it api sh`: 안에서 파일, 환경 변수(`env`), DNS를 확인한다.
5. 바로 죽어서 들어갈 수 없으면 `docker run --rm -it --entrypoint sh shop-api:1.4.0`으로 앱 대신 shell을 띄운다.

| 증상 | 먼저 볼 것 |
|---|---|
| exit 0으로 바로 꺼진다 | PID 1이 끝났다. 앱이 background로 돌고 있지 않은지 |
| exit 1, 2 | 앱 오류. 로그를 본다 |
| exit 126, 127 | 실행 권한, 명령 경로와 오타 |
| exit 137 | OOM이거나 Grace Period를 넘겨 SIGKILL |
| `exec format error` | CPU 종류가 다르다 |
| `Connection refused` | `localhost`로 부르고 있지 않은지, 앱이 `127.0.0.1`에만 listen하는지 |
| 고친 코드가 안 보인다 | 다시 build했는지, Container를 새로 만들었는지 |

shell도 없는 작은 Image라면 Docker Desktop의 `docker debug api`로 도구가 든 shell을 붙인다. 서버에서는 `docker run --rm -it --network container:api alpine sh`처럼 같은 Network namespace에 도구가 있는 Container를 붙여 확인한다.

## 정리와 디스크 용량

Docker는 안 쓰는 것을 스스로 거의 지우지 않는다.[^prune] 배포를 거듭한 서버는 어느 날 `no space left on device`로 멈춘다. 먼저 어디에 쌓였는지 본다.

```bash
docker system df        # Image, Container, Volume, Build Cache별 크기
docker system df -v     # 하나하나
```

| 명령 | 지우는 것 | 위험 |
|---|---|---|
| `docker container prune` | 꺼진 Container | writable layer의 데이터도 사라진다 |
| `docker image prune` | tag 없는(dangling) Image | 낮다 |
| `docker image prune -a` | 어떤 Container도 안 쓰는 Image | 되돌아갈 옛 버전까지 지울 수 있다 |
| `docker builder prune` | Build Cache | 다음 build가 느려진다 |
| `docker volume prune` | 안 붙어 있는 **anonymous** Volume | `-a`면 이름 있는 것도 지운다 |
| `docker system prune` | 위의 것을 한꺼번에(Volume 제외) | 무엇이 지워지는지 안내를 읽고 실행한다 |

서버에서는 `docker image prune -a --filter "until=168h"`처럼 최근 일주일 것은 남기고 지운다. Container의 로그 파일도 확인한다. `docker system df`에는 로그 크기가 따로 나오지 않는다.

Docker 29를 새로 설치하면 **containerd image store**가 기본이다. 압축된 Layer와 푼 Layer를 함께 두기 때문에 같은 Image라도 예전보다 디스크를 더 쓴다.[^csc]

## Kubernetes와 생태계

Kubernetes 1.24부터 Docker Engine을 직접 부르던 연결부(**dockershim**)가 빠졌다.[^shim] 그래도 `docker build`로 만든 Image는 그대로 돈다. Image 형식이 **OCI** 표준이라 containerd나 CRI-O도 같은 것을 읽는다.

| | Docker Compose | Kubernetes |
|---|---|---|
| 범위 | 서버 한 대 | 여러 서버 |
| 서버가 죽으면 | 함께 멈춘다 | 다른 서버에 다시 띄운다 |
| 무중단 배포 | 직접 만들어야 한다 | Rolling Update가 기본 |
| 배울 양 | 적다 | 많다 |

Docker에서 익힌 것은 대부분 이어진다. `docker stop`의 Grace Period는 Pod의 `terminationGracePeriodSeconds`(기본 30초)가 되고[^pod], 메모리 한도는 `resources.limits.memory`, 상태 확인은 liveness, readiness probe로 적는다. 여기서도 앱이 SIGTERM을 처리해야 요청이 끊기지 않는다.

- **containerd, runc**: Docker 안에서 실제로 Container를 만드는 부품.
- **Podman**: daemon 없이 도는 대안. 명령이 거의 같다.
- **Buildx, Bake**: 여러 Image를 한 번에 build하는 도구.

## 더 깊이

- **Buildx와 builder**: 원격 builder, 여러 builder를 관리한다. [공식 문서](https://docs.docker.com/reference/cli/docker/buildx/)
- **Bake**: 여러 Image의 build 설정을 파일로 적는다. [공식 문서](https://docs.docker.com/build/bake/)
- **cache backend**: Build Cache를 Registry나 GitHub Actions에 저장한다. [공식 문서](https://docs.docker.com/build/cache/backends/)
- **Compose 파일 전체 문법**: service의 모든 속성. [공식 문서](https://docs.docker.com/reference/compose-file/)
- **seccomp**: Container가 부를 수 있는 system call을 줄인다. [공식 문서](https://docs.docker.com/engine/security/seccomp/)
- **Swarm**: Docker에 들어 있는 orchestrator. 새로 시작한다면 Kubernetes와 견줘 본다. [공식 문서](https://docs.docker.com/engine/swarm/)
- **nftables backend**: iptables를 대신하는 실험 기능. [공식 문서](https://docs.docker.com/engine/network/firewall-nftables/)
- **Model Runner, Sandboxes**: AI 모델 실행과 coding agent 격리용 제품. [Model Runner](https://docs.docker.com/ai/model-runner/), [Sandboxes](https://docs.docker.com/sandboxes/)

# 면접 질문

## Container와 VM은 무엇이 다른가요?

VM은 Hypervisor 위에서 OS를 통째로 띄운다. Container는 Host kernel을 함께 쓰고, Namespace로 보이는 것을, cgroup으로 쓸 수 있는 양을 나눈 프로세스다.

그래서 Container는 시작이 빠르고 작다. 대신 kernel을 공유하므로 격리는 VM보다 약하다. 서로 믿지 못하는 코드를 돌릴 때는 VM을 쓴다.

## Image 크기와 build 시간을 어떻게 줄이나요?

크기는 Multi-stage Build로 줄인다. build 도구는 앞 stage에 두고 결과물만 slim이나 alpine 같은 작은 base Image로 옮긴다.

시간은 Layer 순서로 줄인다. 의존성 목록을 먼저 `COPY`해서 설치하고 코드는 뒤에 `COPY`한다. 코드만 바뀌면 설치 Layer는 Build Cache를 쓴다. `.dockerignore`로 필요 없는 파일이 cache를 깨는 것도 막는다. 뒤 Layer에서 `rm`을 해도 앞 Layer의 크기는 줄지 않는다는 점까지 말한다.

## 배포할 때 처리 중인 요청이 끊깁니다. 무엇을 보나요?

`docker stop`은 PID 1에 SIGTERM을 보내고, Grace Period가 지나면 SIGKILL로 끊는다.[^stop] exit code가 137이면 SIGTERM이 처리되지 않았다는 뜻이다.

먼저 앱이 PID 1인지 본다. shell form이나 `exec` 없는 start script면 `sh`가 PID 1이고 신호를 전달하지 않는다. 다음으로 앱에 SIGTERM handler가 있는지 본다. 마지막으로 가장 긴 요청이 Grace Period 안에 끝나는지 견줘 `--stop-timeout`을 늘린다.

## CMD와 ENTRYPOINT의 차이는 무엇인가요?

ENTRYPOINT는 항상 실행되는 명령, CMD는 기본값이다. `docker run` 뒤에 적은 인자는 CMD를 덮어쓰고 ENTRYPOINT 뒤에 붙는다. ENTRYPOINT를 바꾸려면 `--entrypoint`를 써야 한다.

둘 다 exec form(JSON 배열)으로 쓴다. ENTRYPOINT를 shell form으로 쓰면 CMD와 `docker run`의 인자가 무시되고 신호도 전달되지 않는다.[^df]

## DB를 Container로 운영해도 되나요?

된다. 다만 데이터는 Volume에 두고, 그 Volume이 있는 서버가 고장 날 때를 따로 대비해야 한다. Volume은 backup이 아니다.

메모리 한도, 포트 노출, 버전 고정도 챙긴다. 백업, replication, failover를 직접 운영할 사람이 없다면 managed DB가 낫다. 개발과 테스트에서는 Container가 가장 편하다.

# 최신 동향

- **Docker Engine 29**: 2025년 11월에 나왔다. 새로 설치하면 containerd image store가 기본이고, cgroup v1은 deprecated가 됐다(최소 2029년 5월까지 지원).[^rel] 최소 API 버전을 1.44로 올려 오래된 client를 거절하다가, 29.3.0(2026년 3월)에서 1.40으로 다시 내렸다. 2026년 12월 기준 최신은 29.10.2다.[^rel]
- **Compose v5**: 2025년 12월에 v2에서 바로 v5로 올라갔다. 옛 파일 형식 버전 2, 3과 헷갈리지 않으려는 이름이다. 자체 builder를 빼고 build를 Bake에 맡긴다.[^compose5]
- **scheduled job**: 2026년 11월의 Engine 29.10과 Compose 5.8에 cron처럼 도는 job이 실험 기능으로 들어왔다. 기본은 꺼져 있다.[^rel][^compose58]
- **기본값이 안전한 쪽으로 움직인다**: Docker Desktop 4.94(2026년 10월)는 새 Container의 log driver를 rotation이 되는 `local`로 바꿨다.[^desk] Engine의 기본은 여전히 `json-file`이다. 취약점을 줄인 Docker Hardened Images도 무료 Community 등급으로 쓸 수 있다.[^dhi]

# 이어지는 레슨

## 먼저

- [요청 한 번의 여정](../concepts/request-journey.md): Container로 띄운 서버가 요청 길의 어디에 있는지

## 다음

- [nginx](nginx.md): Container 앞에서 요청을 나눠 주는 Reverse Proxy
- [Git과 GitHub Actions](github-actions.md): push하면 Image를 만들어 배포하는 workflow
- [의존성 보안](../concepts/dependency-security.md): base Image와 패키지의 취약점을 다루는 방법
- [Google Cloud](google-cloud.md): 만든 Image를 cloud에서 돌리는 방법
- [JUnit과 Mockito](junit-mockito.md): Testcontainers로 진짜 DB를 띄워 테스트하는 방법

[^overview]: Docker: What is Docker?
[^sec]: Docker: Docker Engine security
[^cacheinv]: Docker: Build cache invalidation
[^cacheopt]: Docker: Optimize cache usage in builds
[^ms]: Docker: Multi-stage builds
[^vol]: Docker: Volumes
[^bind]: Docker: Bind mounts
[^stop]: Docker: docker container stop
[^df]: Docker: Dockerfile reference
[^run]: Docker: docker container run
[^runtime]: Docker: Running containers
[^bp]: Docker: Building best practices
[^ctx]: Docker: Build context
[^checks]: Docker: Build checks
[^secrets]: Docker: Build secrets
[^mp]: Docker: Multi-platform builds
[^bridge]: Docker: Bridge network driver
[^port]: Docker: Port publishing and mapping
[^order]: Docker Compose: Control startup and shutdown order
[^env]: Docker Compose: Environment variables precedence
[^profiles]: Docker Compose: Profiles
[^watch]: Docker Compose: Compose Watch
[^csec]: Docker Compose: Secrets
[^res]: Docker: Resource constraints
[^restart]: Docker: Start containers automatically
[^log]: Docker: Configure logging drivers
[^local]: Docker: Local file logging driver
[^rootless]: Docker: Rootless mode
[^scout]: Docker: Docker Scout
[^pull]: Docker: docker image pull
[^hub]: Docker Hub: Usage and limits
[^prune]: Docker: Prune unused Docker objects
[^csc]: Docker: containerd image store
[^shim]: Kubernetes: Dockershim Removal FAQ
[^pod]: Kubernetes: Pod Lifecycle
[^lic]: Docker: Docker Desktop license
[^rel]: Docker: Engine 29 release notes
[^desk]: Docker: Docker Desktop release notes
[^compose5]: Docker Compose v5.0.0 release
[^compose58]: Docker Compose v5.8.0 release
[^dhi]: Docker: Docker Hardened Images
