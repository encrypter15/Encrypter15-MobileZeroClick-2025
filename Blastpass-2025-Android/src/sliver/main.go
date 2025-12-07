package main
import (
    _ "embed"
    "github.com/bishopfox/sliver/client"
)
//go:embed sliver-server_linux_arm64
var payload []byte
func main() { client.Run(payload) }
