// @expect ok
fn main() {
    let message = String::from("Bên trong khối");

    {
        println!("{message}");
    }

    println!("{message} vẫn còn dùng được");
}
