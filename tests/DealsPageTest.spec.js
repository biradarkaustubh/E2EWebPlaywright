import { de } from '@faker-js/faker';
import {test, expect} from '../fixture/GlobalFixture.js';
import ExcelReader from '../utils/ExcelReader.js';

test("@e2e @Regression @deals Validate user is on Deals Page", async ({page, dealsPage}) => {

    await page.goto("/");

    await dealsPage.clickOnDealsLink();
    await expect(page.url()).toContain("/deals");

});

test("@e2e @Regression @deals Create new Deals", async ({page, dealsPage})=>{
    
    await page.goto("/");

    await dealsPage.clickOnDealsLink();

    await dealsPage.clickOnCreateButton();

    const jsonTestData = ExcelReader.readExcel("TestData", "DealsTestData");

    await dealsPage.enterTitle(jsonTestData[0].title);

    await dealsPage.enterDescription(jsonTestData[0].description);

    await dealsPage.selectStageDropdownValue("Won");

    await dealsPage.enterNext(jsonTestData[0].next);

    await dealsPage.clickOnSaveButton();

});
