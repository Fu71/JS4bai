/**
 * 
 * Input: 
 * - điểm chuẩn của hội đồng 
 * - điểm 3 môn của thí sinh 
 * - khu vực (A / B / C / X )
 * - đối tượng dự thi (1 / 2 / 3 / 0)
 * 
 * Process: 
 * - tính điểm ưu tiên dựa trên đk 
 * -tính điểm đối tượng 
 * 
 * 
 * - Tính tổng điểm = môn 1 + môn 2 + môn 3 + utKhuVuc + utDoiTuong
 * Đk đậu: 
 * điểm tổng >= điểm chuẩn 
 * ko có môn nào 0d  
 * 
 * 
 * Output: 
 * in ra kq  
 *  
 * 
 */

const btnSubmit_1 = document.getElementById("btnSubmit_1");
btnSubmit_1.onclick = function () {
    let utKhuVuc = 0;
    let utDoiTuong = 0;
    let total = 0;
    let rs = 0;
    const numberDiemChuan = document.getElementById("numberDiemChuan").value * 1;
    const number1 = document.getElementById("number1").value * 1;
    const number2 = document.getElementById("number2").value * 1;
    const number3 = document.getElementById("number3").value * 1;
    const diemUt = document.getElementById("diemUt").value;
    const diemdiemDoiTuongUt = document.getElementById("diemDoiTuong").value * 1;

    if (diemUt == "A") utKhuVuc = 2;
    else if (diemUt == "B") utKhuVuc = 1;
    else if (diemUt == "C") utKhuVuc = 0.5;
    else utKhuVuc = 0;

    if (diemdiemDoiTuongUt == 1) utDoiTuong = 2.5;
    else if (diemdiemDoiTuongUt == 2) utDoiTuong = 1.5;
    else if (diemdiemDoiTuongUt == 3) utDoiTuong = 1;
    else utDoiTuong = 0;

    total = number1 + number2 + number3 + utKhuVuc + utDoiTuong;
    if (total >= numberDiemChuan) {
        rs = `Thí sinh đậu với số điểm là: ${total}`
    } else {
        rs = `Thí sinh rớt với số điểm là: ${total}`

    }

    if (number1 == 0 || number2 == 0 || number3 == 0)
        rs = `Thí sinh đã rớt `
    const showInfo1 = document.getElementById("showInfo1");
    showInfo1.innerHTML = rs;
    showInfo1.classList.remove("hidden");


}

/**
 * Input: Người dùng nhập số kw đã sử dụng, lấy giá trị từ number 2 
 * 
 * Process: 
 * 
 * kiểm tra số bật điện theo quy tắc đề bài cho: 
 * 
 * từ 1 - 50 kw : 500d/kw 
 * từ 51 - 100 kw tiếp : 650d/kw
 * từ 101 - 200 kw tiếp : 850d/kw
 * từ 201 - 350 kw tiếp : 1100d/kw
 * từ 351 trở đi là 1300d/kw 
 * định dạng rs sang vnd cho đẹp  
 * 
 * Ouput: 
 * in ra tổng tiền 
 */

let soKw = 0;
let soTienPhaiTra = 0;
let rs = 0;

function convertVND(money) {
    const formatter = new Intl.NumberFormat('vi-VN', {
        style: 'currency', currency: 'VND'
    })
    return formatter.format(money);

}

const btnSubmit_2 = document.getElementById("btnSubmit_2");
btnSubmit_2.onclick = function () {

    const soKw = document.getElementById("number_2").value * 1;
    if (soKw <= 50) {
        rs = soKw * 500;
    } else if (soKw >= 51 && soKw <= 100) {
        rs = (50 * 500) + (soKw - 50) * 650;
    } else if (soKw > 100 && soKw <= 200) {
        rs = (50 * 500) + (50 * 650) + ((soKw - 50 - 50) * 850);
    } else if (soKw > 200 && soKw <= 350) {
        rs = (50 * 500) + (50 * 650) + (100 * 850) + ((soKw - 50 - 50 - 100) * 1100);

    } else {
        rs = (50 * 500) + (50 * 650) + (100 * 850) + (150 * 1100) + ((soKw - 350) * 1300);

    }
    const showInfo2 = document.getElementById("showInfo2");
    showInfo2.classList.remove("hidden");
    showInfo2.innerHTML = convertVND(rs);
}



/**
 * Input:
 * - Họ tên
 * - Tổng thu nhập năm (triệu đồng)
 * - Số người phụ thuộc
 *
 * Process:
 * - tnChiuThue = tongThuNhap - 4 - (soNguoiPhuThuoc * 1.6)
 * - Kiểm tra bậc thuế → tính thuePhaiTra
 *
 * Output:
 * - In ra số thuế phải trả
 */

const btnSubmit_3 = document.getElementById("btnSubmit_3");
btnSubmit_3.onclick = function () {
    const hoTen = document.getElementById("hoTen_3").value;
    const tongThuNhap = document.getElementById("tongThuNhap_3").value * 1;
    const soNguoiPhuThuoc = document.getElementById("soNguoiPhuThuoc_3").value * 1;

    // Tính thu nhập chịu thuế
    const tnChiuThue = tongThuNhap - 4 - (soNguoiPhuThuoc * 1.6);

    let thuePhaiTra = 0;
    if (tnChiuThue <= 60) {
        thuePhaiTra = tnChiuThue * 0.05;
    } else if (tnChiuThue <= 120) {
        thuePhaiTra = tnChiuThue * 0.10;
    } else if (tnChiuThue <= 210) {
        thuePhaiTra = tnChiuThue * 0.15;
    } else if (tnChiuThue <= 384) {
        thuePhaiTra = tnChiuThue * 0.20;
    } else if (tnChiuThue <= 624) {
        thuePhaiTra = tnChiuThue * 0.25;
    } else if (tnChiuThue <= 960) {
        thuePhaiTra = tnChiuThue * 0.30;
    } else {
        thuePhaiTra = tnChiuThue * 0.35;
    }

    const showInfo3 = document.getElementById("showInfo3");
    showInfo3.classList.remove("hidden");
    showInfo3.innerHTML = `
        Thu nhập chịu thuế: ${tnChiuThue.toFixed(2)} triệu <br>
        ${hoTen} phải đóng thuế: ${thuePhaiTra.toFixed(2)} triệu đồng
    `;
}





/**
 * Input:
 * - Mã khách hàng
 * - Loại khách hàng (nha_dan / doanh_nghiep)
 * - Số kết nối (chỉ dùng cho doanh nghiệp)
 * - Số kênh cao cấp
 *
 * Process:
 * - Nhà dân:   total = 4.5 + 20.5 + (soKenh * 7.5)
 * - DN:        phiCoBan = soKetNoi <= 10 ? 75 : 75 + (soKetNoi-10)*5
 *              total = 15 + phiCoBan + (soKenh * 50)
 *
 * Output:
 * - In ra tổng tiền hóa đơn
 */

// Hiện/ẩn ô số kết nối khi đổi loại khách hàng
const loaiKhachHang_4 = document.getElementById("loaiKhachHang_4");
loaiKhachHang_4.onchange = function () {
    const soKetNoiDiv = document.getElementById("soKetNoiDiv_4");
    if (this.value == "doanh_nghiep") {
        soKetNoiDiv.classList.remove("hidden"); // hiện ô kết nối
    } else {
        soKetNoiDiv.classList.add("hidden");    // ẩn ô kết nối
    }
}

const btnSubmit_4 = document.getElementById("btnSubmit_4");
btnSubmit_4.onclick = function () {
    const maKhachHang = document.getElementById("maKhachHang_4").value;
    const loai = document.getElementById("loaiKhachHang_4").value;
    const soKetNoi = document.getElementById("soKetNoi_4").value * 1;
    const soKenh = document.getElementById("soKenh_4").value * 1;

    let total = 0;

    if (loai == "nha_dan") {
        total = 4.5 + 20.5 + (soKenh * 7.5);
    } else {
        let phiCoBan = 75;
        if (soKetNoi > 10) {
            phiCoBan = 75 + (soKetNoi - 10) * 5;
        }
        total = 15 + phiCoBan + (soKenh * 50);
    }

    const showInfo4 = document.getElementById("showInfo4");
    showInfo4.classList.remove("hidden");
    showInfo4.innerHTML = `
        Mã KH: ${maKhachHang} <br>
        Tổng tiền hóa đơn: ${total.toFixed(2)}$
    `;
}