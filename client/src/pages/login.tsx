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

const loginSchema = z.object({
  identifier: z.string().min(1, "Email hoặc username là bắt buộc"),
  password: z.string().min(1, "Mật khẩu là bắt buộc"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      setIsLoading(true);
      await login(data);
      setLocation("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4" data-testid="page-login">
      <Card className="w-full max-w-md glass-card border-white/10" data-testid="card-login">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold gradient-text" data-testid="text-login-title">
            Đăng nhập
          </CardTitle>
          <CardDescription className="text-gray-400" data-testid="text-login-description">
            Truy cập vào tài khoản CxN Store của bạn
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="form-login">
            <div>
              <Label htmlFor="identifier" className="text-white" data-testid="label-identifier">
                Email hoặc Username
              </Label>
              <Input
                id="identifier"
                type="text"
                placeholder="Nhập email hoặc username"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
                {...form.register("identifier")}
                data-testid="input-identifier"
              />
              {form.formState.errors.identifier && (
                <p className="text-red-400 text-sm mt-1" data-testid="error-identifier">
                  {form.formState.errors.identifier.message}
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
                placeholder="Nhập mật khẩu"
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

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  className="mr-2" 
                  data-testid="checkbox-remember"
                />
                <span className="text-sm text-gray-400">Ghi nhớ đăng nhập</span>
              </label>
              <a href="#" className="text-sm text-purple-400 hover:underline" data-testid="link-forgot-password">
                Quên mật khẩu?
              </a>
            </div>

            <Button 
              type="submit" 
              className="w-full glow-button bg-gradient-to-r from-purple-600 to-blue-600 py-3"
              disabled={isLoading}
              data-testid="button-submit-login"
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Đang đăng nhập...
                </>
              ) : (
                "Đăng nhập"
              )}
            </Button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-400">
              Chưa có tài khoản?{" "}
              <Link href="/register" className="text-purple-400 hover:underline" data-testid="link-register">
                Đăng ký ngay
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
