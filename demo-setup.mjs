import { copyFile, mkdir } from 'node:fs/promises';
import { constants } from 'node:fs';
import { readEnvironment, updateEnvironment } from './apps/testcase-tool/workspace.mjs';

const storage = new URL('./.qa-kit/', import.meta.url);
await mkdir(storage, { recursive: true });
for (const filename of ['pom.json', 'scripts.json']) {
  try {
    await copyFile(new URL('./demo-seed/' + filename, import.meta.url), new URL(filename, storage), constants.COPYFILE_EXCL);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
  }
}
if (!(await readEnvironment()).url) {
  await updateEnvironment({
    url: 'http://127.0.0.1:4327/test-login',
    context: 'Ứng dụng mô phỏng đăng nhập và chuyển đến thư viện. Tài khoản chỉ có hiệu lực ở localhost.',
    values: { QA_LOGIN_USERNAME: 'chidemo-student', QA_LOGIN_PASSWORD: 'chidemo-demo-only' },
  });
}
