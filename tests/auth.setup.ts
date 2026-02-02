import {test as setup, expect} from "@playwright/test";

const authFile = './.auth/user.json'

setup("autenticate", async({page})=>{

    await page.goto("https://kompot.ai/login");
    await page.getByRole('button', {name:'Switch language'}).click()
   
    await page.locator('text=English').click()
    
    await page.locator('text=User').click()


    await page.locator('[data-testid="login-input-wsid"]').fill('daria')
    
// await page.getByPlaceholder('myworkspace').fill('daria')
// await page.keyboard.type('daria')

await page.locator('[data-testid="login-input-email"]').fill('year15super@gmail.com')

// await page.getByPlaceholder('email@example.com').fill('year15super@gmail.com')
// await page.keyboard.type('year15super@gmail.com')

await page.locator('[data-testid="login-input-password"]').fill('12345678')

// await page.getByPlaceholder('At least 6 characters').fill('12345678')
// await page.keyboard.type('12345678')


await page.locator('[data-testid="login-button-submit"]').click()


// await page.getByRole('button').filter({
//   has: page.locator('svg.lucide-user')
// }).click()

await page.waitForURL('https://kompot.ai/ws')
await page.waitForURL(/\/ws/)
// await page.locator('svg.lucide.lucide-user.w-4.h-4').click()
await page.getByRole('button', {name:'Sign Out'})

await page.context().storageState({path:authFile})

})