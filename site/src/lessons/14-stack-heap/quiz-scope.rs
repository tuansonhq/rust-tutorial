// @expect ok
fn main() {
    let mut s = String::from("ab");
    s.push_str("cd");

    {
        let t = String::from("x");
        println!("{t}");
    }

    println!("{s}");
}
