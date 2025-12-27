import Framework7 from "framework7/lite-bundle";
import Framework7Vue, { registerComponents } from "framework7-vue/bundle";

export default defineNuxtPlugin({
    name: "register-framework7-components",
    setup: (nuxtApp) => {
        console.log("register!!!");
        Framework7.use(Framework7Vue);
        const app = nuxtApp.vueApp;
        registerComponents(app);
        app.use(Framework7Vue);
    },
});
