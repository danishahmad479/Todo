from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import *
import traceback
from rest_framework.authentication import authenticate
from rest_framework import permissions

class RegisterApi(APIView):
    def post(self, request):
        data = request.data
        print(data,"========")
        try:
            serializer = RegisterSerializer(data=data)
            print(request.data,"=====")
            print(serializer,"======")
            if serializer.is_valid():
            
                user = serializer.save()
                return Response({
                    "message": "User registered successfully!",
                }, status=status.HTTP_201_CREATED)
            
        # If serializer validation fails
            return Response({
                "errors": serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)

        except Exception as e:
            # Handle unexpected errors
            print(traceback.format_exc())
            return Response({
                "error": f"Something went wrong: {str(e)}"
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

class LoginApi(APIView):
    def post(self, request):
        try:
            serializer = LoginSerializer(data=request.data)
            if serializer.is_valid():
                username = serializer.validated_data["username"]
                password = serializer.validated_data["password"]

                user = authenticate(username= username, password= password)
                print(type(user))

                # Create JWT tokens manually
                refresh = RefreshToken.for_user(user)

                return Response({
                    "message": "Login successful!",
                    "user" : user.username,
                    "refresh": str(refresh),
                    "access": str(refresh.access_token)
                }, status=status.HTTP_200_OK)

            return Response({"errors": serializer.errors}, status=status.HTTP_400_BAD_REQUEST)

        except Exception as e:
            print(traceback.format_exc())
            return Response({
                "error": f"Something went wrong: {str(e)}"
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)







class TaskApi(APIView):
    permission_classes = [permissions.IsAuthenticated]  # ✅ Only authenticated users can access

    # 🔹 Get all tasks for logged-in user
    def get(self, request):
        try:
            tasks = Task.objects.filter(user=request.user)
            serializer = TaskSerializer(tasks, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            print(traceback.format_exc())
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    # 🔹 Create a new task
    def post(self, request):
        try:
            serializer = TaskSerializer(data=request.data)
            if serializer.is_valid():
                serializer.save(user=request.user)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            print(traceback.format_exc())
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    # 🔹 Update (PUT) a task by ID
    def put(self, request):
        try:
            task_id = request.data.get('id')
            if not task_id:
                return Response({"error": "Task ID is required."}, status=status.HTTP_400_BAD_REQUEST)

            task = Task.objects.filter(id=task_id, user=request.user).first()
            if not task:
                return Response({"error": "Task not found."}, status=status.HTTP_404_NOT_FOUND)

            serializer = TaskSerializer(task, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data, status=status.HTTP_200_OK)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            print(traceback.format_exc())
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    # 🔹 Delete a task by ID
    def delete(self, request):
        try:
            task_id = request.data.get('id')
            if not task_id:
                return Response({"error": "Task ID is required."}, status=status.HTTP_400_BAD_REQUEST)

            task = Task.objects.filter(id=task_id, user=request.user).first()
            if not task:
                return Response({"error": "Task not found."}, status=status.HTTP_404_NOT_FOUND)

            task.delete()
            return Response({"message": "Task deleted successfully!"}, status=status.HTTP_200_OK)
        except Exception as e:
            print(traceback.format_exc())
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class UserProfileAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data)

    def put(self, request):
        serializer = UserProfileSerializer(request.user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request):
        try:
            user = request.user  # delete the authenticated user directly
            username = user.username
            user.delete()
            return Response(
                {"message": f"User '{username}' deleted successfully!"},
                status=status.HTTP_200_OK
            )
        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )