import {test, expect} from '@playwright/test';
import  LoginPage  from '../pages/LoginPage.js';
import  ContactPage  from '../pages/ContactPage.js';
import  DealsPage  from '../pages/DealsPage.js';
import  CompaniesPage  from '../pages/CompaniesPage.js';


const customTest = test.extend({

    loginPage : async ({page}, use )=>{
       await use (new LoginPage(page)); 
    },

    contactPage : async ({page}, use ) =>{
        await use(new ContactPage(page));
    },
    
    dealsPage : async ({page}, use )=>{
        await use(new DealsPage(page));
    },

    companiesPage : async ({page}, use)=>{
        await use(new CompaniesPage(page));
    }
});

module.exports = { test : customTest, expect};

