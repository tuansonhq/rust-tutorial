// @expect ok
fn main() {
    let mut name = String::new();

    std::io::stdin()
        .read_line(&mut name)
        .expect("Không đọc được dòng nhập");

    println!("Bạn nhập: {name}");
}
