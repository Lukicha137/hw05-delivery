// ფაილი: delivery.js
// აღწერა: პროგრამა ითვლის მიტანის საფასურს შეკვეთისთვის.
// წესები:
//   - საბაზისო საფასური: 5 ₾
//   - მანძილის საფასური: 0.8 ₾ თითო კილომეტრზე
//   - წევრებს მიტანის საფასურზე 20% ფასდაკლება
//   - შეკვეთა 100 ₾-ზე მეტი ან ტოლი: მიტანა უფასოა
//   - შეკვეთა 30 ₾-ზე ნაკლები და მანძილი 10 კმ-ზე მეტი: მიტანა არ ხორციელდება

// data
const orderTotal = 45;      // შეკვეთის ჯამი ₾-ში
const distanceKm = 4;       // მანძილი კილომეტრებში
const isMember = true;      // არის თუ არა წევრი

// calculation
const BASE_FEE = 5;
const PER_KM = 0.8;
let fee = BASE_FEE + distanceKm * PER_KM;
if (isMember) {
  fee = fee * 0.8;
}

// decision
let status;
if (distanceKm > 10 && orderTotal < 30) {
  status = "მიტანა არ ხორციელდება";
  fee = 0;
} else if (orderTotal >= 100) {
  status = "მიტანა უფასოა";
  fee = 0;
} else {
  status = "მიტანა ხორციელდება";
}

// result
console.log(`სტატუსი: ${status}`);
console.log(`მიტანის საფასური: ${fee.toFixed(2)} ₾`);
console.log(`სულ გადასახდელი: ${(orderTotal + fee).toFixed(2)} ₾`);