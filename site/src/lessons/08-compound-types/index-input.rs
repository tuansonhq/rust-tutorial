// @expect ok
// @stdin
use std::io;

fn main() {
    let a = [1, 2, 3, 4, 5];

    println!("Nhập vị trí (index) trong mảng:");

    let mut index = String::new();

    io::stdin()
        .read_line(&mut index)
        .expect("Không đọc được dòng");

    let index: usize = index
        .trim()
        .parse()
        .expect("Vị trí phải là một số");

    let element = a[index];

    println!("Phần tử ở vị trí {index} là: {element}");
}
