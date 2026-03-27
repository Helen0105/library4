// import { nanoid } from 'nanoid'



// const data = [
//   {
//     name: "Іван",
//     age: 25,
//     city: "Київ"
//   },
//   {
//     name: "Марія",
//     age: 30,
//     city: "Львів"
//   },
//   {
//     name: "Олег",
//     age: 22,
//     city: "Одеса"
//   }
// ];

// const result = data.map((item) => {
//     return {
//         ...item, 
//         id: nanoid(5)
//     };
// });
// console.log(result);


//pnotify
import { alert, notice, info, success, error, defaultModules } from '@pnotify/core/dist/PNotify.js';
import * as PNotifyMobile from '@pnotify/mobile/dist/PNotifyMobile.js';
import '@pnotify/core/dist/BrightTheme.css';
import "@pnotify/core/dist/PNotify.css";

defaultModules.set(PNotifyMobile, {});

info({

text: 'This message will be shown for 5 seconds.',

delay: 5000,

});