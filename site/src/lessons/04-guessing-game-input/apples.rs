// @expect ok
fn main() {
    let apples = 5; // không đổi được (immutable)
    let mut bananas = 5; // đổi được (mutable)
    bananas = bananas + 1;
    println!("Táo: {apples}, chuối: {bananas}");
}
