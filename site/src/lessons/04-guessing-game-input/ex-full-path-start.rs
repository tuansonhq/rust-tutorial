// @expect compile_fail E0433
fn main() {
    let mut name = String::new();

    io::stdin()
        .read_line(&mut name)
        .expect("Không đọc được dòng nhập");

    println!("Bạn nhập: {name}");
}
