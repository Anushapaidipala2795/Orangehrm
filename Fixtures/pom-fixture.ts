import { LoginPage } from "../Pages/LoginPage";
import {test as basetest} from '@playwright/test'


type pomFixture={
    loginPage:LoginPage;
}

export const test= basetest.extend<pomFixture>({

    loginPage:async ({page}, use)=>
    {
await use(new LoginPage(page))
    }

})