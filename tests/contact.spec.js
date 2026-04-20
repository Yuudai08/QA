import { test } from '@playwright/test';
import { LoginPage } from '../pageObjects/login.po.js';
import { ContactPage } from '../pageObjects/contact.po.js';
import { authenticateUser, createEntity, getEntity, validateEntity } from '../utils/helper.spec.js';
import testData from '../fixtures/loginFixture.json';
import contactTestData from '../fixtures/contactTestData.json';


test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await page.goto('/');
    await login.login("ram123@gmail.com", "Ram@123");
    await login.verifyValidLogin();
});

test.describe('Contact testcases', () => {

    test('Contact Add test', async ({ page, request }) => {
        const contact = new ContactPage(page);

        await contact.contactAdd("Rajesh", "hamal", "1919-12-12", "hamal@gmail.com", "980000000", "Thamel", "Kathmandu", "Bagmati", "44600", "Nepal");
        await contact.viewContact();

        await contact.validateContactCreated("Rajesh", "hamal", "1919-12-12", "hamal@gmail.com", "98000000", "Thamel", "Kathmandu", "Bagmati", "44600", "Nepal");
    });
    test('Contact Edit test', async ({ page, request }) => {
        const Data = {
            "firstName": "Nabin",
            "lastName": "nabin",
            "birthdate": "1990-06-30",
            "email": "binbin@gmail.com",
            "phone": "9898989898",
            "street1": "Add1",
            "city": "City1",
            "stateProvince": "State1",
            "postalCode": "12345",
            "country": "Nepal"
        };

        const contact = new ContactPage(page);

        const accessToken = await authenticateUser(testData.validUser.username, testData.validUser.password, { request });
        await createEntity(Data, accessToken, '/contacts', { request });

        await page.reload();
        await contact.viewContact();
        await contact.contactEdit(
            contactTestData.contactEdit.firstName,
            contactTestData.contactEdit.lastName,
            contactTestData.contactEdit.birthdate,
            contactTestData.contactEdit.email,
            contactTestData.contactEdit.phone,
            contactTestData.contactEdit.street1,
            contactTestData.contactEdit.city,
            contactTestData.contactEdit.stateProvince,
            contactTestData.contactEdit.postalCode,
            contactTestData.contactEdit.country
        );
        await contact.validateContactCreated(
            contactTestData.contactEdit.firstName,
            contactTestData.contactEdit.lastName,
            contactTestData.contactEdit.birthdate,
            contactTestData.contactEdit.email,
            contactTestData.contactEdit.phone,
            contactTestData.contactEdit.street1,
            contactTestData.contactEdit.city,
            contactTestData.contactEdit.stateProvince,
            contactTestData.contactEdit.postalCode,
            contactTestData.contactEdit.country
        );


    });

    test.only('Contact Delete test', async ({ page, request }) => {
        const contact = new ContactPage(page);

        const deleteData = {
            "firstName": "Delete",
            "lastName": "Me",
            "birthdate": "1990-01-01",
            "email": "deleteme@example.com",
            "phone": "1234567890",
            "street1": "123 Delete St",
            "city": "DeleteCity",
            "stateProvince": "DS",
            "postalCode": "00000",
            "country": "USA"
        };
        const accessToken = await authenticateUser(testData.validUser.username, testData.validUser.password, { request });
        await createEntity(deleteData, accessToken, '/contacts', { request });

        await page.reload();
        await contact.viewContact();
        const id = await getEntity(accessToken, '/contacts', '200', { request });
        await contact.contactDelete();
        await page.waitForURL(/.*contactList/);
        await validateEntity(accessToken, '/contacts/' + id, '404', { request });
    });
});