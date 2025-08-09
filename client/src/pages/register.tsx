import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/components/auth/auth-context";

const registerSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  username: z.string()
    .min(3, "Username phải có ít nhất 3 ký tự")
    .max(20, "Username không được quá 20 ký tự")
    .regex(/^[a-zA-Z0-9_]+$/, "Username chỉ được chứa chữ cái, số và dấu gạch dưới"),
  discordId: z.string()
    .min(1, "Discord ID là bắt buộc")
    .regex(/^\d+$/, "Discord ID phải là số"),
  password: z.string()
    .min(6, "Mật khẩu phải có ít nhất 6 ký tự")
    .max(100, "Mật khẩu không được quá 100 ký tự"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Mật khẩu xác nhận không khớp",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function Register() {
  const [, setLocation] = useLocation();
  const { register: registerUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      username: "",
      discordId: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      setIsLoading(true);
      await registerUser({
        email: data.email,
        username: data.username,
        discordId: data.discordId,
        password: data.password,
      });
      setLocation("/dashboard");
    } catch (error) {
      console.error("Register error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4" data-testid="page-register">
      <Card className="w-full max-w-md glass-card border-white/10" data-testid="card-register">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold gradient-text" data-testid="text-register-title">
            Đăng ký
          </CardTitle>
          <CardDescription className="text-gray-400" data-testid="text-register-description">
            Tạo tài khoản CxN Store để bắt đầu
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="form-register">
            <div>
              <Label htmlFor="email" className="text-white" data-testid="label-email">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Nhập địa chỉ email"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
                {...form.register("email")}
                data-testid="input-email"
              />
              {form.formState.errors.email && (
                <p className="text-red-400 text-sm mt-1" data-testid="error-email">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="username" className="text-white" data-testid="label-username">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Chọn username"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
                {...form.register("username")}
                data-testid="input-username"
              />
              {form.formState.errors.username && (
                <p className="text-red-400 text-sm mt-1" data-testid="error-username">
                  {form.formState.errors.username.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="discordId" className="text-white" data-testid="label-discord-id">
                Discord ID *
              </Label>
              <Input
                id="discordId"
                type="text"
                placeholder="Nhập Discord ID của bạn"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
                {...form.register("discordId")}
                data-testid="input-discord-id"
              />
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mt-2">
                <div className="flex items-start space-x-2">
                  <i className="fas fa-info-circle text-blue-400 text-sm mt-0.5"></i>
                  <div>
                    <p className="text-blue-400 text-xs font-medium mb-1">Cách lấy Discord ID:</p>
                    <ol className="text-gray-300 text-xs space-y-1">
                      <li>1. Mở Discord → Settings → Advanced</li>
                      <li>2. Bật "Developer Mode"</li>
                      <li>3. Right-click vào tên của bạn → "Copy User ID"</li>
                    </ol>
                  </div>
                </div>
              </div>
              {form.formState.errors.discordId && (
                <p className="text-red-400 text-sm mt-1" data-testid="error-discord-id">
                  {form.formState.errors.discordId.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="password" className="text-white" data-testid="label-password">
                Mật khẩu
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Tạo mật khẩu"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
                {...form.register("password")}
                data-testid="input-password"
              />
              {form.formState.errors.password && (
                <p className="text-red-400 text-sm mt-1" data-testid="error-password">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="confirmPassword" className="text-white" data-testid="label-confirm-password">
                Xác nhận mật khẩu
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Nhập lại mật khẩu"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
                {...form.register("confirmPassword")}
                data-testid="input-confirm-password"
              />
              {form.formState.errors.confirmPassword && (
                <p className="text-red-400 text-sm mt-1" data-testid="error-confirm-password">
                  {form.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full glow-button bg-gradient-to-r from-purple-600 to-blue-600 py-3"
              disabled={isLoading}
              data-testid="button-submit-register"
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Đang tạo tài khoản...
                </>
              ) : (
                "Đăng ký"
              )}
            </Button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-400">
              Đã có tài khoản?{" "}
              <Link href="/login" className="text-purple-400 hover:underline" data-testid="link-login">
                Đăng nhập ngay
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
