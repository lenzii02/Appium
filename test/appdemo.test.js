import { expect } from 'chai';

describe('ApiDemos App Test', () => {

  it('Aplikasi terbuka', async () => {
    const activity = await browser.getCurrentActivity();
    expect(activity).to.include('.ApiDemos');
    console.log('✅ Aplikasi ApiDemos terbuka');
  });

});
