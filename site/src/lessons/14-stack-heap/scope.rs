// @expect ok
fn main() {
    {                      // s chưa có ở đây, chưa khai báo
        let s = "hello";   // s có hiệu lực từ đây

        println!("{s}");   // làm gì đó với s
    }                      // hết scope, s không còn hiệu lực
}
