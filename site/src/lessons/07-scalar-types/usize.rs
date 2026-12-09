// @expect ok
fn main() {
    println!("usize chiếm {} byte", size_of::<usize>());
    println!("usize::MAX = {}", usize::MAX);
}
