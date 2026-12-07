// @expect ok
fn main() {
    let ten = "Lan";
    let tuoi = 17;

    // Đặt tên biến ngay trong cặp ngoặc nhọn
    println!("{ten} năm nay {tuoi} tuổi.");

    // Hoặc để trống {} rồi truyền giá trị theo thứ tự
    println!("{} + {} = {}", 2, 3, 2 + 3);

    // Muốn in chính dấu ngoặc nhọn thì viết hai lần
    println!("Placeholder trông như thế này: {{}}");
}
