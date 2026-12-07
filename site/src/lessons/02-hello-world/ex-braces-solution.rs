// @expect ok
fn main() {
    let a = 7;
    let b = 8;

    // Muốn in chính dấu ngoặc nhọn thì viết hai lần
    println!("{{}} là placeholder");
    // Placeholder {} để trống nhận cả một biểu thức như a * b
    println!("{a} x {b} = {}", a * b);
}
