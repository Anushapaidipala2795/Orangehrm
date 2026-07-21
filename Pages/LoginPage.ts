import { Locator,Page } from "@playwright/test";


export class LoginPage{
   readonly page:Page;
readonly userName:Locator;
readonly password:Locator;
readonly login:Locator;



    constructor(page:Page)
    {
    this.page=page;
    this.userName=page.getByPlaceholder('Username');
    this.password=page.getByPlaceholder('Password');
    this.login=page.getByRole('button',{name:' Login '});
    

    }

    async gotoUrl()
{
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
}
    async logintoPage(user:string,pass:string)
{
    await this.userName.fill(user);
    await this.password.fill(pass);
    await this.login.click();

}
}

