import {test, expect} from '../fixture/GlobalFixture.js';
import JsonReader from '../utils/JsonReader.js'

// test.beforeEach("Precondition", async (page)=>{
//     await page.goto("/");
// });


test("@e2e @Regression @company Validate user is on Companies Page", async ({ page, companiesPage })=>{
    await page.goto("/");

    await companiesPage.clickOnCompaniesLink();
    const url = await page.url();
    await expect(url).toContain("companies");
});


test("@e2e @Regression @company Create new Company", async ({page, companiesPage})=>{

        await page.goto("/");

    await companiesPage.clickOnCompaniesLink();

    await companiesPage.clickOnCreateButton();

    const companyTestData = JsonReader.readJson("companiesPageTestData");
    await companiesPage.enterCompanyName(companyTestData.companyName);
    await companiesPage.enterWebsite(companyTestData.website);
    await companiesPage.enterAddress(companyTestData.address);
    await companiesPage.enterCity(companyTestData.city);
    await companiesPage.enterState(companyTestData.state);
    await companiesPage.enterZipcode(companyTestData.pincode);
    await companiesPage.enterEmail(companyTestData.email);
    await companiesPage.clickOnSaveButton();


});
