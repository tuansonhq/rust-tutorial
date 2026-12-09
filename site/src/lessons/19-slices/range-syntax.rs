// @expect ok
fn main() {
    let s = String::from("hello");
    let len = s.len();

    let start = &s[..2]; // như &s[0..2]
    let end = &s[3..]; // như &s[3..len]
    let all = &s[..]; // như &s[0..len]

    println!("{start} {end} {all}");
    println!("{} {} {}", &s[0..2], &s[3..len], &s[0..len]);
}
