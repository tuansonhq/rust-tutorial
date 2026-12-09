// @expect compile_fail E0308
fn main() {
    let mut s = String::from("hello");

    change(&s);

    println!("{s}");
}

fn change(some_string: &mut String) {
    some_string.push_str(", world");
}
