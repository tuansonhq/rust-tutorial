// @expect ok
fn len_plus_one(s: &String) -> usize {
    s.len() + 1
}

fn main() {
    let a = String::from("abc");
    let n = len_plus_one(&a);
    println!("{a} {n}");
}
