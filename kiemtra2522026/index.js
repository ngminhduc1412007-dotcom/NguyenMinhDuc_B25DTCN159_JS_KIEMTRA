let orders = ["Don hang A", "Don hang B", "Don hang C", "Don hang D", "Don hnag E"];
let revenus = [1500, 2800, 1200, -500, 3200];
revenus = revenus.some((element) => element < 0)
console.log(revenus);
revenus = revenus.reduce((accumlative, element, index) => {
    accumlative += element;
    console.log(element);
});
let netProfits = revenus;
netProfits = netProfits.forEach(element => {
    return element;
});
let revenu = revenus - (revenus * 0.1);