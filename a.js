let arr1 = [
    { id: 1, name: "Muhammad", address: "khonashon" }
];

let arr2 = [
    { id: 1, surname: "Ganiev", city: "Dushanbe" }
];

let arr3 = [
    { id: 1, age: 17, lang: "tajik" }
];

let arr4 = [
    { id: 1, job: "bot", gender: "male" }
]

let arr = arr1.map((e) => {
    let a2 = arr2.find((el) => el.id === e.id);
    let a3 = arr3.find((el) => el.id === e.id);
    let a4 = arr4.find((el) => el.id === e.id);

    return { ...e, ...a2, ...a3, ...a4 }
});

console.log(arr);