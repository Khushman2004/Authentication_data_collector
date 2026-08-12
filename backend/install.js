const { execSync } = require('child_process');

function run() {
  let success = false;
  let attempts = 0;
  while (!success && attempts < 5) {
    try {
      attempts++;
      console.log(`Attempt ${attempts}...`);
      execSync('npm install prisma@5.21.1 @prisma/client@5.21.1', { stdio: 'inherit' });
      success = true;
    } catch (e) {
      console.log(`Attempt ${attempts} failed.`);
    }
  }
}
run();
