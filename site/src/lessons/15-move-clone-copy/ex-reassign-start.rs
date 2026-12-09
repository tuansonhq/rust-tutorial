// @expect compile_fail E0384
fn main() {
    let status = String::from("đang tải");
    println!("Trạng thái: {status}");

    status = String::from("xong");
    println!("Trạng thái: {status}");
}
