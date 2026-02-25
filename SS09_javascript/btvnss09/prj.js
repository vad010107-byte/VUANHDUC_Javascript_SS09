let names = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];
let loop = true;
while (loop) {
  let choice = prompt(`--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình

Vui lòng nhập lựa chọn của bạn (1-7):`);
  if (choice === null) {
    loop = false;
    break;
  }

  switch (Number(choice)) {
   case 1:
  let highProducts = [];

  for (let i = 0; i < names.length; i++) {
    if (prices[i] > 500) {
      highProducts.push(names[i]);
    }
  }

  if (highProducts.length > 0) {
    alert("cac san pham co gia tri (>500):\n" + highProducts.join(", "));
  } else {
    alert("khong cos san pham nao thoa man yeu cau ....");
  }

  break;
    case 2:
      let  maxStock= stocks.some((s) => s === 0);
      let maxPrices = prices.every((p) => p > 100);

      alert(`Kết quả kiểm định:- Có sản phẩm hết hàng: ${maxStock ? "Có" : "Không"}
- Tất cả sản phẩm giá > 100: ${maxPrices ? "Đúng" : "Sai"}`);
      break;

    case 3:
      let totalValue = prices.reduce((total, price, index) => {
        return total + price * stocks[index];
      }, 0);
      alert( `Tổng giá trị tài sản hiện có trong kho: ${totalValue()} USD`);
      break;

    case 4:
      prices.forEach((price, index) => {
        prices[index] = price * 0.9;
      });
      alert("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
      console.log(prices);
      break;

    case 5:
    case 6:
    case 7:
      loop = false;
      alert("Đã thoát chương trình. Hẹn gặp lại!");
      break;

    default:
      alert("Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.");
      break;
  }
}
