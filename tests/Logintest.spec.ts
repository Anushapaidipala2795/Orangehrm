//import {test} from '@playwright/test'
//import {LoginPage} from '../Pages/LoginPage'


import process from 'process';
import {test} from '../Fixtures/pom-fixture'
import CommonUtils from '../Utilis/Common-utils';


test('Login to portal',async ({page,loginPage}) =>{

const commonUtilsObj=new CommonUtils();
console.log('Attempting to decrypt TEST_USERNAME...');
const decryptUser=commonUtilsObj.decryptData(process.env.TEST_USERNAME!)
const decryptPassword=commonUtilsObj.decryptData(process.env.TEST_PASSWORD!)
await loginPage.gotoUrl();
await loginPage.logintoPage(decryptUser,decryptPassword);

});