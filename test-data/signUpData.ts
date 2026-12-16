import { faker } from '@faker-js/faker';

export const generateSignUpData = () => {

    const password = 'England@123456';

    const uniqueEmail = `developer_${Date.now()}_${faker.string.alphanumeric(7).toLowerCase()}@gmail.com`;
    

    return {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: uniqueEmail,
        password: password,
        confirmPassword: password,
        group: '2nd Group 2026 (2026)'
    };
};
