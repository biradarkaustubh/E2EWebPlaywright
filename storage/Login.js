import { chromium } from "@playwright/test";
import   env  from '../env/env.config.js';
import LoginPage  from "../pages/LoginPage.js";
import logger from '../utils/logger.js';
import { log } from "node:console";


export default async function loginStorageState()
    {

        logger.info('Open chromium browser in headed Mode');
        
        const browser = await chromium.launch();
        const context = await browser.newContext();
        const page = await context.newPage();
        
        logger.info(`Opening application Login Page Url `);
        await page.goto(env.BASE_URL);

        const loginPage = new LoginPage(page);
        
        await loginPage.enterUsername(env.USERNAME);
        
        await loginPage.enterPassword(env.PASSWORD);
        
        await loginPage.clickOnLoginButton();

        await page.waitForLoadState('networkidle');

        await page.context().storageState({path : './storage/login.json'});

        await browser.close();
    }

