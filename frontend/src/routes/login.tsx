import { zodResolver } from "@hookform/resolvers/zod"
import {
  createFileRoute,
  Link as RouterLink,
  redirect,
} from "@tanstack/react-router"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { LogIn, Mail, Lock } from "lucide-react"

import type { Body_login_login_access_token as AccessToken } from "@/client"
import { AuthLayout } from "@/components/Common/AuthLayout"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { LoadingButton } from "@/components/ui/loading-button"
import { PasswordInput } from "@/components/ui/password-input"
import { Card, CardContent } from "@/components/ui/card"
import useAuth, { isLoggedIn } from "@/hooks/useAuth"

const formSchema = z.object({
  username: z.email({ message: "Введите корректный email" }),
  password: z
    .string()
    .min(1, { message: "Введите пароль" })
    .min(8, { message: "Пароль должен содержать не менее 8 символов" }),
}) satisfies z.ZodType<AccessToken>

type FormData = z.infer<typeof formSchema>

export const Route = createFileRoute("/login")({
  component: Login,
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({
        to: "/",
      })
    }
  },
  head: () => ({
    meta: [
      {
        title: "Вход — Образовательная платформа",
      },
    ],
  }),
})

function Login() {
  const { loginMutation } = useAuth()
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      username: "",
      password: "",
    },
  })

  const onSubmit = (data: FormData) => {
    if (loginMutation.isPending) return
    loginMutation.mutate(data)
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-md mx-auto">
        <Card className="border-hair bg-surface-1">
          <CardContent className="p-8">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
              >
                {/* Header */}
                <div className="flex flex-col items-center gap-4 text-center mb-2">
                  <h1 className="display-hero text-4xl">Вход</h1>
                  <p className="body-md text-mute">
                    Войдите в свой аккаунт
                  </p>
                </div>

                {/* Form Fields */}
                <div className="grid gap-5">
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="label-sm">Email</FormLabel>
                        <FormControl>
                          <Input
                            data-testid="email-input"
                            placeholder="user@example.com"
                            type="email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="label-sm">Пароль</FormLabel>
                        <FormControl>
                          <PasswordInput
                            data-testid="password-input"
                            placeholder="Введите пароль"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  <LoadingButton
                    type="submit"
                    loading={loginMutation.isPending}
                    className="h-11 text-base font-semibold"
                  >
                    {loginMutation.isPending ? "Вход..." : "Войти"}
                  </LoadingButton>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Demo Credentials */}
        <div className="mt-8 p-4 rounded-2xl border border-hair bg-surface-2 text-center">
          <p className="label-sm text-mute mb-2">ТЕСТОВЫЕ УЧЕТНЫЕ ДАННЫЕ</p>
          <div className="space-y-1">
            <p className="body-xs text-fg font-mono">admin@example.com</p>
            <p className="body-xs text-mute">пароль: changethis</p>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
