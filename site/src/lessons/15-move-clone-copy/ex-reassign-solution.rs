// @expect ok
fn main() {
    let mut status = String::from("đang tải");
    println!("Trạng thái: {status}");

    status = String::from("xong");
    println!("Trạng thái: {status}");
}
