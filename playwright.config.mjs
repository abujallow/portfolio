import {defineConfig} from "@playwright/test";
export default defineConfig({
 testDir:"./tests",testMatch:"**/*.spec.mjs",fullyParallel:true,workers:2,timeout:30000,
 use:{baseURL:"http://127.0.0.1:3000",browserName:"chromium",headless:true,launchOptions:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:["--no-sandbox"]}:{}},
 webServer:{command:"npm run start -- --hostname 127.0.0.1",url:"http://127.0.0.1:3000",reuseExistingServer:!process.env.CI,timeout:60000},
 reporter:"list"
});
