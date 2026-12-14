## Node.js 및 npm 설치

### 1. Node.js (npm 포함)

[Node.js 공식 사이트](https://nodejs.org/)에서 LTS 버전을 설치합니다. (Windows는 설치 마법사를 쓰면 `node`, `npm` 명령이 Path에 잡힙니다.) npm은 Node.js에 함께 설치되므로 따로 설치하지 않습니다.

설치 후 터미널을 새로 열고 다음으로 확인합니다.

```bash
node -v
npm -v
```

**Windows 참고:** `npm`을 찾을 수 없다고 나오면, Node 설치 폴더(보통 `C:\Program Files\nodejs`)가 사용자 **Path**에 있는지 확인합니다. Node 설치 시 “Add to PATH” 옵션을 켰다면 대부분 자동입니다.

### 2. 이 프로젝트에서 실행

프로젝트 루트(`package.json`이 있는 폴더)에서:

```bash
npm ci
npm run dev
```

`npm ci`는 `package-lock.json`에 적힌 버전 그대로 설치합니다. 처음 받은 PC에서는 npm 캐시가 비어 있어 설치가 오래 걸릴 수 있습니다.

## 스택

- React 19 + TypeScript 5.9
- Vite 7
- tailwind 4
- React Router 7
