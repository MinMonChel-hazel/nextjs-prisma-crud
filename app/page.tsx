import { db } from "./lib/db";
import { revalidatePath } from 'next/cache';
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


export default async function Home() {

  async function createPost(formData: FormData) {
    "use server";

    const post = await db.post.create({
    data: {
      title: formData.get("title") as string,
      body: formData.get("body") as string,
    },
  });
  revalidatePath(`/`);
    return post;
  }

  const postData = await db.post.findMany();

  async function updatePost(formData: FormData) {
    "use server";

    const post = await db.post.update({
      where: {
        id: formData.get("id") as string,
      },
      data: {
        title: formData.get("title") as string,
        body: formData.get("body") as string,
      },
    });
    revalidatePath(`/`);
    return post;
  }

  async function deletePost(formData: FormData) {
    "use server";

    const post = await db.post.delete({
      where: {
        id: formData.get("id") as string,
      },
    });
    revalidatePath(`/`);
    return post;
  }

  return (
    <div className="max-w-xl mx-auto my-4 space-y-2">
    <Card>
      <CardHeader>
        <CardTitle>CRUD</CardTitle>
        <CardDescription>Create, Read, Update & Delete</CardDescription>
      </CardHeader>
      <CardContent>
          <form action={createPost} className="space-y-2">
        <Input name="title" />
        <Input name="body" />
        <Button variant="default" className="w-full">Submit</Button>
      </form>
      </CardContent>
      
    </Card>
      
      <div className="max-w-xl mx-auto mt-8">
        <h1 className="text-2xl font-bold">All Posts</h1>
        <div>
          {postData.map((post) => (
            <div key={post.id} className="my-3">
              <Card>
                <CardHeader>
                  <CardTitle>{post.title}</CardTitle>
                  <CardDescription>{post.body}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form action={updatePost} className="space-y-2">
                    <Input name="id" type="hidden" defaultValue={post.id} />
                    <Input name="title" defaultValue={post.title} />
                    <Input name="body" defaultValue={post.body} />
                    <Button variant="default" className="cursor-pointer">Update</Button>    
                  </form> 
                </CardContent>
                <CardFooter>
                  <form action={deletePost} className="flex-1">
                    <Input name="id" type="hidden" defaultValue={post.id} />
                    <Button variant="destructive" className="cursor-pointer">Delete</Button>
                  </form>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>

      
    </div>
  );
}
