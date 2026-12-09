// @expect ok
fn bump(s: &mut String) {
    s.push_str("!");
}

fn main() {
    let mut s = String::from("hey");
    bump(&mut s);
    bump(&mut s);
    println!("{s}");
}
